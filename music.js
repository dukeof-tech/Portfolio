// The music collection in the Den: every album is a vinyl. Covers live in assets/music/<artist>/<album>.webp
(function () {
  if (!window.denWall) return;
  // One line per album: picture name, title, date, type, guest, text, the record label's [background, ink],
  // and a special look for the record if it has one ('ice' or 'diamond').
  // No label colours means there is no cover yet: the sleeve shows the title instead.
  var ARTISTS = [{
    id: 'drake', code: 'DRK', name: 'Drake', note: 'My favourite artist of all time. I love every album.',
    albums: [
      ['so-far-gone', 'So Far Gone', '2009-02-13', 'Mixtape', '', 'The mixtape that broke through. “Best I Ever Had” is on it.', ['#D91F2A', '#FFFFFF']],
      ['thank-me-later', 'Thank Me Later', '2010-06-15', 'Album', '', 'Drake’s first studio album. “Over” and “Find Your Love” are both on it.', ['#D93A2B', '#FFFFFF']],
      ['take-care', 'Take Care', '2011-11-15', 'Album', '', 'It won the Grammy for Best Rap Album. “Headlines” and “Marvins Room” are both on it.', ['#C79A52', '#17120A']],
      ['nothing-was-the-same', 'Nothing Was the Same', '2013-09-24', 'Album', '', '“Started From the Bottom” and “Hold On, We’re Going Home” are both on it.', ['#2C8FDB', '#FFFFFF']],
      ['if-youre-reading-this', 'If You’re Reading This It’s Too Late', '2015-02-13', 'Mixtape', '', 'It came out as a surprise, with no warning at all. “Energy” and “Know Yourself” are both on it.', ['#F1F0EC', '#17181A']],
      ['what-a-time', 'What a Time to Be Alive', '2015-09-20', 'Mixtape', 'Future', 'Made with Future. “Jumpman” is on it.', ['#F5F7FA', '#17181A'], 'diamond'],
      ['views', 'Views', '2016-04-29', 'Album', '', 'First called Views From the 6, after Toronto, where Drake is from. “One Dance” and “Hotline Bling” are both on it.', ['#8B979C', '#11161A']],
      ['more-life', 'More Life', '2017-03-18', 'Playlist', '', 'Drake called this one a playlist instead of an album. “Passionfruit” is on it.', ['#1566B0', '#FFFFFF']],
      ['scorpion', 'Scorpion', '2018-06-29', 'Double album', '', 'Two sides, one mostly rap and one mostly R&B. “God’s Plan” and “In My Feelings” are both on it.', ['#8E8E8C', '#111214']],
      ['care-package', 'Care Package', '2019-08-02', 'Compilation', '', 'Older songs that never had an album to live on, all in one place.', ['#AFC3D2', '#0E1318']],
      ['dark-lane-demo-tapes', 'Dark Lane Demo Tapes', '2020-05-01', 'Mixtape', '', 'Loose songs and leaks, gathered up. “Toosie Slide” is on this one.', ['#8C8428', '#12140A']],
      ['certified-lover-boy', 'Certified Lover Boy', '2021-09-03', 'Album', '', '“Champagne Poetry” and “Way 2 Sexy” are both on it.', ['#A24DB8', '#FFFFFF']],
      ['honestly-nevermind', 'Honestly, Nevermind', '2022-06-17', 'Album', '', 'The one that went to the dance floor: house beats and very little rapping.', ['#8FC3D6', '#14161A']],
      ['her-loss', 'Her Loss', '2022-11-04', 'Album', '21 Savage', 'Made with 21 Savage. “Rich Flex” is on it.', ['#B79DB3', '#1B1220']],
      ['for-all-the-dogs', 'For All the Dogs', '2023-10-06', 'Album', '', 'Drake’s son drew the cover. “First Person Shooter” with J. Cole is on it.', ['#E2E2DE', '#B3261E']],
      ['some-sexy-songs-4-u', '$ome $exy $ongs 4 U', '2025-02-14', 'Album', 'PartyNextDoor', 'Made with PartyNextDoor, and out on Valentine’s Day. “Nokia” is on it.', ['#E8432E', '#FFFFFF']],
      ['iceman', 'Iceman', '2026-05-15', 'Album', '', 'A giant ice sculpture in Toronto helped announce it. On the cover, the bracelet spells out the name.', ['#F2FAFD', '#143848'], 'ice'],
      ['maid-of-honour', 'Maid of Honour', '2026-05-15', 'Album', '', 'The club one, full of house and dance. It came out on the same day as Iceman and Habibti.', ['#D3BDB8', '#2B2224']],
      ['habibti', 'Habibti (FOMO)', '2026-10', 'Deluxe album', '', 'Habibti is Arabic for “my love”. The R&B album came out in May, and the FOMO version added four new songs. Don Toliver is on two of them.', ['#E9D6AF', '#2A2320']]
    ]
  }, {
    id: 'burna-boy', code: 'BRN', name: 'Burna Boy', note: '7 records, 2015 to 2025',
    albums: [
      ['on-a-spaceship', 'On a Spaceship', '2015-11-25', 'Album', '', 'Burna Boy’s second studio album. “Soke” is on it.', ['#4A4C50', '#FFFFFF']],
      ['outside', 'Outside', '2018-01-26', 'Album', '', '“Ye” and “Heaven’s Gate” with Lily Allen are both on it.', ['#0E0E10', '#F7C531']],
      ['african-giant', 'African Giant', '2019-07-26', 'Album', '', 'The cover is based on Nigeria’s first 10 naira note. “On the Low” and “Killin Dem” are both on it.', ['#D8CFB8', '#7A2F1E']],
      ['twice-as-tall', 'Twice as Tall', '2020-08-14', 'Album', '', 'It won the Grammy for Best Global Music Album. “Wonderful” and “Real Life” are both on it.', ['#D98A2B', '#1A1206']],
      ['love-damini', 'Love, Damini', '2022-07-08', 'Album', '', 'Damini is Burna Boy’s own first name. “Last Last” and “For My Hand” are both on it.', ['#9E1B1E', '#FFFFFF']],
      ['i-told-them', 'I Told Them…', '2023-08-25', 'Album', '', '“Sittin’ on Top of the World” and “Cheat on Me” with Dave are both on it.', ['#1F6FAE', '#FFFFFF']],
      ['no-sign-of-weakness', 'No Sign of Weakness', '2025-07-11', 'Album', '', '“TaTaTa” with Travis Scott and “Sweet Love” are both on it.', ['#123A2A', '#FFFFFF']]
    ]
  }, {
    id: 'juice-wrld', code: 'JCE', name: 'Juice WRLD', note: '4 records, 2018 to 2021',
    albums: [
      ['goodbye-and-good-riddance', 'Goodbye & Good Riddance', '2018-05-23', 'Album', '', 'Juice WRLD’s first studio album. “Lucid Dreams” and “All Girls Are the Same” are both on it.', ['#2A8FC4', '#0C1418']],
      ['death-race-for-love', 'Death Race for Love', '2019-03-08', 'Album', '', 'The title and the cover come from the PlayStation game Twisted Metal. “Robbery” is on it.', ['#A92E1A', '#FFFFFF']],
      ['legends-never-die', 'Legends Never Die', '2020-07-10', 'Album', '', 'The first album to come out after Juice WRLD passed away. “Come & Go” and “Life’s a Mess” are both on it.', ['#E0709A', '#1B0A12']],
      ['fighting-demons', 'Fighting Demons', '2021-12-10', 'Album', '', 'Released alongside the HBO documentary Into the Abyss. “Already Dead” and “Wandered to LA” are both on it.', ['#8B949B', '#101316']]
    ]
  }, {
    id: 'kanye-west', code: 'KNY', name: 'Kanye West', note: '10 records, 2004 to 2021',
    albums: [
      ['the-college-dropout', 'The College Dropout', '2004-02-10', 'Album', '', 'The first album, and it won the Grammy for Best Rap Album. “All Falls Down” and “Jesus Walks” are both on it.', ['#6B1414', '#F2B233']],
      ['late-registration', 'Late Registration', '2005-08-30', 'Album', '', 'Another Grammy for Best Rap Album. “Gold Digger” and “Heard ’Em Say” are both on it.', ['#3A2418', '#E0BC55']],
      ['graduation', 'Graduation', '2007-09-11', 'Album', '', 'Takashi Murakami made the artwork. “Stronger” and “Flashing Lights” are both on it.', ['#7A3C9E', '#FFFFFF']],
      ['808s-and-heartbreak', '808s & Heartbreak', '2008-11-24', 'Album', '', 'Named after the Roland TR-808 drum machine, which is used all through it. “Heartless” and “Love Lockdown” are both on it.', ['#C3CECC', '#8E1B15']],
      ['my-beautiful-dark-twisted-fantasy', 'My Beautiful Dark Twisted Fantasy', '2010-11-22', 'Album', '', 'It won the Grammy for Best Rap Album, and George Condo painted the covers. “Power” and “All of the Lights” are both on it.', ['#C41D35', '#FFFFFF']],
      ['watch-the-throne', 'Watch the Throne', '2011-08-08', 'Album', 'Jay-Z', 'Made with Jay-Z. “Otis” and “No Church in the Wild” are both on it.', ['#CDAE6E', '#2A1E08']],
      ['the-life-of-pablo', 'The Life of Pablo', '2016-02-14', 'Album', '', 'The title changed three times before it came out. “Ultralight Beam” and “Famous” are both on it.', ['#F58B4F', '#17120E']],
      ['ye', 'ye', '2018-06-01', 'Album', '', '“Ghost Town” and “Yikes” are both on it.', ['#22364A', '#7CF26B']],
      ['jesus-is-king', 'Jesus Is King', '2019-10-25', 'Album', '', 'A gospel album, and it won the Grammy for Best Contemporary Christian Music Album. “Follow God” is on it.', ['#1420C8', '#F2E14B']],
      ['donda', 'Donda', '2021-08-29', 'Album', '', 'Named after Kanye’s mother, Donda West. “Hurricane” and “Jail” are both on it.', ['#111111', '#EDEDED']]
    ]
  }];
  // Other artists Duke likes, without records of their own yet. Each name opens Spotify.
  var MORE = ['Sade', 'Asake', 'Frank Ocean', 'Willow', 'Yeat', 'Bad Bunny', 'Cleo Sol', 'Jay-Z', 'Pimmie', 'Zaylevelten', 'Tyler, The Creator', 'Young Thug', 'Giveon', 'Bryson Tiller', 'Gunna', 'Snoop Dogg', 'Lil Wayne', 'Sonder', 'Jhené Aiko', 'Kehlani', 'Samara Cyn', 'Camila Cabello', 'Tems', 'Taves', 'PartyNextDoor', 'Coco Jones', 'Seyi Vibez', 'Shallipopi', 'H.E.R.', 'Justin Bieber', 'Little Simz', 'Daniel Caesar', 'Summer Walker', 'Jessie Reyez', 'SZA', 'J Hus', 'Don Toliver', 'Jorja Smith', 'Sol ChYld',
    'Baby Keem', 'Lil Durk', 'Brent Faiyaz', 'Jack Harlow', 'Kendrick Lamar', 'JID', '6lack', 'Travis Scott', 'Future', '21 Savage', 'Lojay', 'Ed Sheeran', 'Olamide', 'J. Cole', 'Metro Boomin', 'Stormzy', 'NF', 'BuzzCukes', 'Blaqbonez', 'Victony', 'Jon Bellion', 'Olivia Rodrigo', 'Fireboy DML', 'CKay', 'Dave', 'Central Cee', 'Koffee', 'Eminem', 'Coi Leray', 'Kid Cudi', 'Jerry King', 'ArrDee', 'Tion Wayne', 'Khaid', 'Billie Eilish', 'Omah Lay', 'Chris Brown', 'BoyWithUke', 'Black Sherif',
    'Lil Baby', 'The Kid LAROI', 'Lil Nas X', 'Davido', 'Aṣa', 'Beyoncé', 'Polo G', 'Trippie Redd', 'Lil Yachty', 'Megan Thee Stallion', 'Cardi B', 'Falz', 'Bella Shmurda', 'Ruger', 'Ayra Starr', 'YNW Melly', 'DaBaby', 'Roddy Ricch', 'Kodak Black', 'The Weeknd', 'Selena Gomez', 'Ariana Grande', 'Rema', 'BNXN'];

  var make = denWall.make;
  var groups = ARTISTS.map(function (who) {
    return { id: who.id, name: who.name, note: who.note, items: who.albums.map(function (a, i) {
      return { id: a[0], title: a[1], date: a[2], type: a[3], with: a[4], text: a[5], label: a[6], look: a[7], code: who.code + '-' + ('00' + (i + 1)).slice(-3), src: a[6] && 'assets/music/' + who.id + '/' + a[0] + '.webp' };
    }) };
  });
  // The button says who is inside
  var names = ARTISTS.map(function (a) { return a.name; }), total = ARTISTS.reduce(function (n, a) { return n + a.albums.length; }, 0);
  var small = document.querySelector('[data-collection-open="music"] small');
  if (small) small.textContent = (names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' : '') + names[names.length - 1] + ', ' + total + ' records';
  groups.push({ id: 'more', name: 'More artists', note: MORE.length + ' others I like. Pick one to find them on Spotify.', items: [], links: MORE.map(function (name) {
    return [name, 'https://open.spotify.com/search/' + encodeURIComponent(name) + '/artists'];
  }) });

  // A sleeve with its record behind it. It is decoration: the name is always written beside it.
  function vinyl(it, artist) {
    var v = make('span', 'mc-vinyl'), disc = make('span', 'mc-disc'), label = make('span', 'mc-label'), sleeve = make('span', 'mc-sleeve');
    v.setAttribute('aria-hidden', 'true');
    if (it.label) { label.style.background = it.label[0]; label.style.color = it.label[1]; }
    if (it.look) { disc.classList.add('is-' + it.look); disc.append(make('span', 'mc-look')); }
    label.append(make('b', '', artist.name), make('i', '', it.code)); disc.append(label);
    if (it.src) { var img = make('img'); img.loading = 'lazy'; img.width = img.height = 720; img.alt = ''; img.src = it.src; sleeve.append(img); }
    else sleeve.append(make('b', '', it.title));
    v.append(disc, sleeve); return v;
  }

  denWall({
    root: 'music', title: 'My collection', groups: groups, spins: true,
    words: { groups: 'Artists', sheet: 'Album details', close: 'Close this album', prev: 'Previous album', next: 'Next album' },
    wide: .82, tall: .82, gapX: [1.13, 1.4], gapY: [.97, 1.25], least: .8,
    art: vinyl,
    by: function (it, artist) { return artist.name + (it.with ? ' and ' + it.with : ''); },
    facts: function (it) {
      var month = it.date.length < 8;
      return [['Released', new Date(it.date + (month ? '-15' : '') + 'T12:00:00').toLocaleDateString('en-GB', { day: month ? undefined : 'numeric', month: 'long', year: 'numeric' })], ['Type', it.type]];
    },
    link: function (it, artist) { return ['Find it on Spotify', 'https://open.spotify.com/search/' + encodeURIComponent(artist.name + ' ' + it.title.replace(/’/g, "'").replace('…', '')) + '/albums']; }
  });
})();
