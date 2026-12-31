// What Duke is playing on Spotify right now, or played last.
// The keys live in Vercel's environment variables and never reach the browser:
//   SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN
// The refresh token lasts 6 months. To renew it, run spotify-connect.mjs again.

const API = 'https://api.spotify.com/v1/me/player';
let access = null; // { token, until }, reused while this function stays warm

async function getAccessToken() {
  if (access && access.until > Date.now()) return access.token;
  const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret, SPOTIFY_REFRESH_TOKEN: refresh } = process.env;
  if (!id || !secret || !refresh) throw new Error('not connected');
  const r = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + Buffer.from(id + ':' + secret).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refresh }),
    signal: AbortSignal.timeout(5000)
  });
  const data = await r.json().catch(() => ({}));
  // Only the error code is logged, never a key
  if (!r.ok || !data.access_token) throw new Error('token ' + r.status + ' ' + (data.error || ''));
  if (data.refresh_token && data.refresh_token !== refresh) console.warn('Spotify replaced the refresh token: run spotify-connect.mjs again.');
  access = { token: data.access_token, until: Date.now() + (data.expires_in - 60) * 1000 };
  return access.token;
}

async function ask(path) {
  const r = await fetch(API + path, {
    headers: { Authorization: 'Bearer ' + (await getAccessToken()) },
    signal: AbortSignal.timeout(5000)
  });
  if (r.status === 204) return null;
  if (r.status === 401) access = null;
  if (!r.ok) throw new Error(path.split('?')[0] + ' ' + r.status);
  return r.json();
}

function tidy(track) {
  const images = (track.album && track.album.images) || [];
  const art = images.find((i) => i.width && i.width <= 320) || images[0];
  return {
    title: track.name,
    artists: track.artists.map((a) => a.name),
    album: track.album && track.album.name,
    url: (track.external_urls && track.external_urls.spotify) || null,
    art: (art && art.url) || null
  };
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).json({ state: 'off' });
  }
  try {
    const now = await ask('/currently-playing');
    let out;
    if (now && now.is_playing && now.item && now.currently_playing_type === 'track') {
      out = { state: 'playing', ...tidy(now.item), progress: now.progress_ms || 0, duration: now.item.duration_ms, asOf: Date.now() };
    } else {
      const last = await ask('/recently-played?limit=1');
      const item = last && last.items && last.items[0];
      out = item ? { state: 'recent', ...tidy(item.track), playedAt: item.played_at } : { state: 'off' };
    }
    // Everyone shares one answer for 20 seconds, so visitors can't use up the Spotify quota
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=20, stale-while-revalidate=20');
    return res.status(200).json(out);
  } catch (e) {
    if (e.message !== 'not connected') console.error('Spotify:', e.message);
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60');
    return res.status(200).json({ state: 'off' });
  }
};
