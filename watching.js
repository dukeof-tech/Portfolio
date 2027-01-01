// The poster wall in the Den's Watching part. Posters live in assets/watching/<name>.webp
(function () {
  if (!window.denWall) return;
  // One line per show: picture name, title, years, group, length, made by, text
  var SHOWS = [
    ['friends', 'Friends', '1994 to 2004', 'sitcoms', '10 seasons, 236 episodes', 'David Crane and Marta Kauffman', 'Six friends in Manhattan, in their twenties and thirties, getting through work and love together. My number one.'],
    ['brooklyn-nine-nine', 'Brooklyn Nine-Nine', '2013 to 2021', 'sitcoms', '8 seasons, 153 episodes', 'Dan Goor and Michael Schur', 'The detectives of a Brooklyn police precinct get a new captain, and he is a lot stricter than they are used to.'],
    ['naruto', 'Naruto', '2002 to 2017', 'anime', '720 episodes, counting Shippuden', 'Studio Pierrot, from the manga by Masashi Kishimoto', 'Naruto Uzumaki is an orphan and a ninja who wants his village to respect him, and to lead it one day as Hokage.'],
    ['bleach', 'Bleach', '2004 to 2012', 'anime', '366 episodes', 'Studio Pierrot, from the manga by Tite Kubo', 'Ichigo Kurosaki gets the powers of a Soul Reaper and has to protect people from evil spirits.'],
    ['hunter-x-hunter', 'Hunter × Hunter', '2011 to 2014', 'anime', '148 episodes', 'Madhouse, from the manga by Yoshihiro Togashi', 'Gon sets out to become a licensed Hunter and find the father who left him.'],
    ['my-hero-academia', 'My Hero Academia', '2016 to 2025', 'anime', '8 seasons, 170 episodes', 'Bones, from the manga by Kōhei Horikoshi', 'Izuku Midoriya is born without a superpower and still ends up at a school for heroes.'],
    ['kurokos-basketball', 'Kuroko’s Basketball', '2012 to 2015', 'anime', '3 seasons, 75 episodes', 'Production I.G, from the manga by Tadatoshi Fujimaki', 'A high school basketball team aims for the national tournament.'],
    ['parasyte', 'Parasyte: The Maxim', '2014 to 2015', 'anime', '24 episodes', 'Madhouse, from the manga by Hitoshi Iwaaki', 'A student ends up with a parasite living in his arm, and the two have to work together against the others.'],
    ['the-avengers', 'The Avengers', '2012', 'superheroes', '143 minutes', 'Marvel Studios, directed by Joss Whedon', 'Nick Fury brings a team of heroes together to stop Loki.'],
    ['justice-league', 'Justice League', '2001 to 2004', 'superheroes', '2 seasons, 52 episodes', 'Warner Bros. Animation, developed by Bruce Timm', 'Superman, Batman and the rest of the League. Their Watchtower is why the Den is a space station.'],
    ['justice-league-unlimited', 'Justice League Unlimited', '2004 to 2006', 'superheroes', '3 seasons, 39 episodes', 'Warner Bros. Animation, developed by Bruce Timm', 'It picks up after Justice League, with a much bigger team of heroes.']
  ].map(function (a) { return { id: a[0], title: a[1], code: a[2], group: a[3], length: a[4], made: a[5], text: a[6] }; });
  var some = function (g) { return SHOWS.filter(function (s) { return s.group === g; }); }, make = denWall.make;

  denWall({
    root: 'watching', title: 'My favourites',
    words: { groups: 'Kinds', sheet: 'About this one', close: 'Close this one', prev: 'Previous poster', next: 'Next poster' },
    groups: [
      { id: 'all', name: 'All', note: SHOWS.length + ' favourites so far', items: SHOWS },
      { id: 'sitcoms', name: 'Sitcoms', note: 'Friends is my all-time favourite.', items: some('sitcoms') },
      { id: 'anime', name: 'Anime', note: some('anime').length + ' for now', items: some('anime') },
      { id: 'superheroes', name: 'Superheroes', note: 'I’m a Superman and Batman guy.', items: some('superheroes') },
      { id: 'youtube', name: 'YouTube', note: 'I mostly watch whatever comes up, but I do go on these.', items: [], links: [['Mobbin', 'https://www.youtube.com/@mobbindesign'], ['Kai Cenat', 'https://www.youtube.com/@KaiCenat']] }
    ],
    wide: 1, tall: 1.5, gapX: [1.16, 1.5], gapY: [1.66, 1.9], least: .4, round: 2.4,
    art: function (it) {
      var p = make('span', 'mc-vinyl is-poster'), s = make('span', 'mc-sleeve'), img = make('img');
      p.setAttribute('aria-hidden', 'true'); img.loading = 'lazy'; img.width = 540; img.height = 810; img.alt = ''; img.src = 'assets/watching/' + it.id + '.webp';
      s.append(img); p.append(s); return p;
    },
    by: function (it) { return it.id === 'the-avengers' ? 'Film' : { sitcoms: 'Sitcom', anime: 'Anime', superheroes: 'Animated series' }[it.group]; },
    facts: function (it) { return [['Length', it.length], ['Made by', it.made]]; },
    link: function (it) { return ['Find the trailer on YouTube', 'https://www.youtube.com/results?search_query=' + encodeURIComponent(it.title.replace(/’/g, "'") + ' trailer')]; }
  });
})();
