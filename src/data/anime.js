// Demo catalog. Replace the `src` fields with your own stream URLs
// (MP4 or HLS .m3u8) from sources you have the rights to use.

const sample = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample'

export const animeList = [
  {
    id: 'neon-drift',
    title: 'Neon Drift',
    tagline: 'Racing hearts at lightspeed',
    year: 2025,
    rating: 8.7,
    genres: ['Sci-Fi', 'Action', 'Racing'],
    colors: ['#ff2d78', '#7a1fff'],
    synopsis:
      'In a future Tokyo where street races happen between skyscrapers, a rookie pilot discovers her childhood rival is now the champion of the underground circuit. Every drift hides a secret, and every turn could be her last.',
    episodes: [
      { id: 'e1', number: 1, title: 'Ignition', src: `${sample}/BigBuckBunny.mp4` },
      { id: 'e2', number: 2, title: 'Redline', src: `${sample}/ForBiggerBlazes.mp4` },
      { id: 'e3', number: 3, title: 'Night Circuit', src: `${sample}/ForBiggerEscapes.mp4` },
    ],
  },
  {
    id: 'spirit-forge',
    title: 'Spirit Forge',
    tagline: 'Every blade remembers',
    year: 2024,
    rating: 9.1,
    genres: ['Fantasy', 'Adventure'],
    colors: ['#00c2a8', '#1854ff'],
    synopsis:
      'A young blacksmith inherits a forge that can shape spirits into weapons. Hunted by an empire that wants the forge for itself, she must decide which spirits deserve to be born - and which should stay buried.',
    episodes: [
      { id: 'e1', number: 1, title: 'The Ember', src: `${sample}/ElephantsDream.mp4` },
      { id: 'e2', number: 2, title: 'Kintsugi', src: `${sample}/ForBiggerFun.mp4` },
      { id: 'e3', number: 3, title: 'The Last Fold', src: `${sample}/ForBiggerJoyrides.mp4` },
    ],
  },
  {
    id: 'moonlit-bento',
    title: 'Moonlit Bento',
    tagline: 'Small kitchen, big feelings',
    year: 2023,
    rating: 8.2,
    genres: ['Slice of Life', 'Comedy'],
    colors: ['#ffb02e', '#ff2d78'],
    synopsis:
      'A midnight-only food stall run by a retired chef serves one customer at a time, and each bento is crafted to heal exactly what that customer is hiding from.',
    episodes: [
      { id: 'e1', number: 1, title: 'Tamago at Midnight', src: `${sample}/ForBiggerMeltdowns.mp4` },
      { id: 'e2', number: 2, title: 'A Bowl of Rain', src: `${sample}/SubaruOutbackOnStreetAndDirt.mp4` },
    ],
  },
  {
    id: 'titan-garden',
    title: 'Titan Garden',
    tagline: 'Grow something worth defending',
    year: 2025,
    rating: 8.9,
    genres: ['Action', 'Drama', 'Mecha'],
    colors: ['#43e97b', '#0f9b8e'],
    synopsis:
      'Humanity survives in greenhouse cities guarded by colossal living walls. When the walls begin to bloom, a gardener-cadet learns the titans were never the enemy.',
    episodes: [
      { id: 'e1', number: 1, title: 'First Bloom', src: `${sample}/Sintel.mp4` },
      { id: 'e2', number: 2, title: 'Roots of War', src: `${sample}/TearsOfSteel.mp4` },
      { id: 'e3', number: 3, title: 'The Gardener', src: `${sample}/ForBiggerBlazes.mp4` },
    ],
  },
  {
    id: 'phantom-line',
    title: 'Phantom Line',
    tagline: 'The last train never stops',
    year: 2022,
    rating: 8.4,
    genres: ['Mystery', 'Supernatural'],
    colors: ['#8e2de2', '#4a00e0'],
    synopsis:
      'Every night at 3:33, a train appears on an abandoned line. A detective boards it to find her missing brother, but each stop returns a passenger who should not exist.',
    episodes: [
      { id: 'e1', number: 1, title: 'Platform 0', src: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8' },
      { id: 'e2', number: 2, title: 'The Conductor', src: `${sample}/ElephantsDream.mp4` },
    ],
  },
  {
    id: 'solar-requiem',
    title: 'Solar Requiem',
    tagline: 'Sing until the sun returns',
    year: 2024,
    rating: 9.3,
    genres: ['Music', 'Drama', 'Sci-Fi'],
    colors: ['#f7971e', '#ffd200'],
    synopsis:
      'After the sun dims, a choir of orphans is sent into space to sing for it. Their songs are the only thing keeping the remaining light alive - and the only thing the darkness fears.',
    episodes: [
      { id: 'e1', number: 1, title: 'Prelude to Dawn', src: `${sample}/ForBiggerJoyrides.mp4` },
      { id: 'e2', number: 2, title: 'Aria of Ash', src: `${sample}/ForBiggerEscapes.mp4` },
    ],
  },
]

export const getAnime = (id) => animeList.find((a) => a.id === id)
