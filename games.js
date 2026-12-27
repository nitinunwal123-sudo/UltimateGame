const GAMES = [
  {
    "id": 1,
    "title": "Neon Snake",
    "category": "Arcade",
    "emoji": "🐍",
    "type": "snake",
    "plays": 63875
  },
  {
    "id": 2,
    "title": "Bubble Pop",
    "category": "Puzzle",
    "emoji": "🫧",
    "type": "memory",
    "plays": 87623
  },
  {
    "id": 3,
    "title": "Sky Dodge",
    "category": "Action",
    "emoji": "🚀",
    "type": "dodge",
    "plays": 26925
  },
  {
    "id": 4,
    "title": "Pixel Pong",
    "category": "Sports",
    "emoji": "🏓",
    "type": "pong",
    "plays": 75026
  },
  {
    "id": 5,
    "title": "Brick Breaker",
    "category": "Arcade",
    "emoji": "🧱",
    "type": "breakout",
    "plays": 77070
  },
  {
    "id": 6,
    "title": "Memory Match",
    "category": "Puzzle",
    "emoji": "🧠",
    "type": "memory",
    "plays": 78343
  },
  {
    "id": 7,
    "title": "Rocket Run",
    "category": "Action",
    "emoji": "🚀",
    "type": "dodge",
    "plays": 15445
  },
  {
    "id": 8,
    "title": "Jungle Snake",
    "category": "Arcade",
    "emoji": "🌴",
    "type": "snake",
    "plays": 50188
  },
  {
    "id": 9,
    "title": "Star Catcher",
    "category": "Casual",
    "emoji": "⭐",
    "type": "catch",
    "plays": 73937
  },
  {
    "id": 10,
    "title": "Paddle Clash",
    "category": "Sports",
    "emoji": "🏓",
    "type": "pong",
    "plays": 75799
  },
  {
    "id": 11,
    "title": "Candy Pairs",
    "category": "Puzzle",
    "emoji": "🍬",
    "type": "memory",
    "plays": 67661
  },
  {
    "id": 12,
    "title": "Meteor Escape",
    "category": "Action",
    "emoji": "☄️",
    "type": "dodge",
    "plays": 89686
  },
  {
    "id": 13,
    "title": "Retro Breakout",
    "category": "Arcade",
    "emoji": "👾",
    "type": "breakout",
    "plays": 42815
  },
  {
    "id": 14,
    "title": "Fruit Catch",
    "category": "Casual",
    "emoji": "🍎",
    "type": "catch",
    "plays": 92770
  },
  {
    "id": 15,
    "title": "Turbo Pong",
    "category": "Sports",
    "emoji": "🏓",
    "type": "pong",
    "plays": 92090
  },
  {
    "id": 16,
    "title": "Snake Classic",
    "category": "Arcade",
    "emoji": "🟢",
    "type": "snake",
    "plays": 38252
  },
  {
    "id": 17,
    "title": "Gem Match",
    "category": "Puzzle",
    "emoji": "💎",
    "type": "memory",
    "plays": 71988
  },
  {
    "id": 18,
    "title": "Asteroid Dash",
    "category": "Action",
    "emoji": "🪐",
    "type": "dodge",
    "plays": 17241
  },
  {
    "id": 19,
    "title": "Basket Catch",
    "category": "Sports",
    "emoji": "🏀",
    "type": "catch",
    "plays": 16597
  },
  {
    "id": 20,
    "title": "Block Smash",
    "category": "Arcade",
    "emoji": "💥",
    "type": "breakout",
    "plays": 89538
  },
  {
    "id": 21,
    "title": "Ocean Pairs",
    "category": "Puzzle",
    "emoji": "🐠",
    "type": "memory",
    "plays": 86595
  },
  {
    "id": 22,
    "title": "Comet Runner",
    "category": "Action",
    "emoji": "☄️",
    "type": "dodge",
    "plays": 37600
  },
  {
    "id": 23,
    "title": "Panda Catch",
    "category": "Casual",
    "emoji": "🐼",
    "type": "catch",
    "plays": 96617
  },
  {
    "id": 24,
    "title": "Table Tennis Mini",
    "category": "Sports",
    "emoji": "🏓",
    "type": "pong",
    "plays": 23304
  },
  {
    "id": 25,
    "title": "Glow Breaker",
    "category": "Arcade",
    "emoji": "✨",
    "type": "breakout",
    "plays": 57940
  },
  {
    "id": 26,
    "title": "Desert Snake",
    "category": "Arcade",
    "emoji": "🐫",
    "type": "snake",
    "plays": 61862
  },
  {
    "id": 27,
    "title": "Robot Memory",
    "category": "Puzzle",
    "emoji": "🤖",
    "type": "memory",
    "plays": 88788
  },
  {
    "id": 28,
    "title": "Lightning Dodge",
    "category": "Action",
    "emoji": "⚡",
    "type": "dodge",
    "plays": 71150
  },
  {
    "id": 29,
    "title": "Fruit Basket",
    "category": "Casual",
    "emoji": "🍓",
    "type": "catch",
    "plays": 7494
  },
  {
    "id": 30,
    "title": "Space Pong",
    "category": "Sports",
    "emoji": "🛸",
    "type": "pong",
    "plays": 52030
  },
  {
    "id": 31,
    "title": "Jewel Flip",
    "category": "Puzzle",
    "emoji": "💠",
    "type": "memory",
    "plays": 20770
  },
  {
    "id": 32,
    "title": "Cave Escape",
    "category": "Action",
    "emoji": "🦇",
    "type": "dodge",
    "plays": 51321
  },
  {
    "id": 33,
    "title": "Classic Snake",
    "category": "Arcade",
    "emoji": "🐍",
    "type": "snake",
    "plays": 7787
  },
  {
    "id": 34,
    "title": "Star Collector",
    "category": "Casual",
    "emoji": "🌟",
    "type": "catch",
    "plays": 84510
  },
  {
    "id": 35,
    "title": "Power Breaker",
    "category": "Arcade",
    "emoji": "🔨",
    "type": "breakout",
    "plays": 29028
  },
  {
    "id": 36,
    "title": "Animal Pairs",
    "category": "Puzzle",
    "emoji": "🦊",
    "type": "memory",
    "plays": 16681
  },
  {
    "id": 37,
    "title": "Rocket Dodge",
    "category": "Action",
    "emoji": "🛸",
    "type": "dodge",
    "plays": 24282
  },
  {
    "id": 38,
    "title": "Goal Keeper",
    "category": "Sports",
    "emoji": "🥅",
    "type": "catch",
    "plays": 34795
  },
  {
    "id": 39,
    "title": "Paddle Party",
    "category": "Sports",
    "emoji": "🎾",
    "type": "pong",
    "plays": 37754
  },
  {
    "id": 40,
    "title": "Neon Bricks",
    "category": "Arcade",
    "emoji": "🟪",
    "type": "breakout",
    "plays": 54591
  },
  {
    "id": 41,
    "title": "Forest Snake",
    "category": "Arcade",
    "emoji": "🌳",
    "type": "snake",
    "plays": 42469
  },
  {
    "id": 42,
    "title": "Shape Match",
    "category": "Puzzle",
    "emoji": "🔷",
    "type": "memory",
    "plays": 20053
  },
  {
    "id": 43,
    "title": "Fireball Run",
    "category": "Action",
    "emoji": "🔥",
    "type": "dodge",
    "plays": 1755
  },
  {
    "id": 44,
    "title": "Cookie Catch",
    "category": "Casual",
    "emoji": "🍪",
    "type": "catch",
    "plays": 10376
  },
  {
    "id": 45,
    "title": "Mini Pong Pro",
    "category": "Sports",
    "emoji": "🏓",
    "type": "pong",
    "plays": 88423
  },
  {
    "id": 46,
    "title": "Galaxy Breaker",
    "category": "Arcade",
    "emoji": "🌌",
    "type": "breakout",
    "plays": 47672
  },
  {
    "id": 47,
    "title": "Ocean Memory",
    "category": "Puzzle",
    "emoji": "🐬",
    "type": "memory",
    "plays": 70173
  },
  {
    "id": 48,
    "title": "Turbo Escape",
    "category": "Action",
    "emoji": "🏎️",
    "type": "dodge",
    "plays": 97759
  },
  {
    "id": 49,
    "title": "Balloon Catch",
    "category": "Casual",
    "emoji": "🎈",
    "type": "catch",
    "plays": 82760
  },
  {
    "id": 50,
    "title": "Snake Arena",
    "category": "Arcade",
    "emoji": "🐉",
    "type": "snake",
    "plays": 61325
  },
  {
    "id": 51,
    "title": "Color Pairs",
    "category": "Puzzle",
    "emoji": "🎨",
    "type": "memory",
    "plays": 29328
  },
  {
    "id": 52,
    "title": "Cloud Jumper",
    "category": "Action",
    "emoji": "☁️",
    "type": "dodge",
    "plays": 59634
  },
  {
    "id": 53,
    "title": "Pizza Catch",
    "category": "Casual",
    "emoji": "🍕",
    "type": "catch",
    "plays": 83476
  },
  {
    "id": 54,
    "title": "Pong Legends",
    "category": "Sports",
    "emoji": "🏆",
    "type": "pong",
    "plays": 10275
  },
  {
    "id": 55,
    "title": "Brick Blast",
    "category": "Arcade",
    "emoji": "🧩",
    "type": "breakout",
    "plays": 31579
  },
  {
    "id": 56,
    "title": "Dino Memory",
    "category": "Puzzle",
    "emoji": "🦖",
    "type": "memory",
    "plays": 40929
  },
  {
    "id": 57,
    "title": "Night Drive Dodge",
    "category": "Racing",
    "emoji": "🚗",
    "type": "dodge",
    "plays": 96786
  },
  {
    "id": 58,
    "title": "Coin Collector",
    "category": "Casual",
    "emoji": "🪙",
    "type": "catch",
    "plays": 4085
  },
  {
    "id": 59,
    "title": "Speed Snake",
    "category": "Arcade",
    "emoji": "⚡",
    "type": "snake",
    "plays": 25204
  },
  {
    "id": 60,
    "title": "Rainbow Breaker",
    "category": "Arcade",
    "emoji": "🌈",
    "type": "breakout",
    "plays": 83658
  }
];
