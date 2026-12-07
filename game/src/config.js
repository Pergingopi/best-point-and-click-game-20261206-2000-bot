// config.js — the tunable constants of Mira and the Clockwork Lighthouse:
// canvas size, layout bands, hotspot rectangles, palette, and the seeded
// decoration tables (rain, book spines, floor planks, sparkles) so every
// render is deterministic. No Math.random and no clock reads live here.
(function () {
  var Mira = window.Mira || (window.Mira = {});

  // A small seeded generator: the same seed draws the same room every run,
  // which keeps screenshots byte-identical across capture runs.
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var rng = mulberry32(20261206);
  var i;

  var rain = [];
  for (i = 0; i < 42; i++) {
    rain.push({
      x: 1018 + rng() * 176,
      y: 62 + rng() * 150,
      len: 9 + rng() * 14,
      speed: 0.05 + rng() * 0.08,
      slant: 0.25 + rng() * 0.2,
    });
  }

  var books = [];
  var spineColors = ['#7a3b2e', '#2e4a6b', '#5d6b2e', '#6b4a7a', '#8a6d2f', '#3e6b5d', '#93392f'];
  for (i = 0; i < 14; i++) {
    books.push({
      w: 10 + rng() * 8,
      h: 34 + rng() * 22,
      color: spineColors[Math.floor(rng() * spineColors.length)],
      tilt: rng() < 0.14 ? (rng() - 0.5) * 0.3 : 0,
    });
  }

  var planks = [];
  for (i = 0; i < 9; i++) {
    planks.push(0.86 + rng() * 0.22);
  }

  var sparkles = [];
  for (i = 0; i < 24; i++) {
    sparkles.push({ dx: rng(), dy: rng(), phase: rng() * 6.28, size: 2 + rng() * 3 });
  }

  Mira.config = {
    width: 1280,
    height: 720,
    sceneHeight: 560,
    dialogueY: 560,
    dialogueHeight: 80,
    inventoryY: 640,
    inventoryHeight: 80,
    floorY: 540,
    walkSpeed: 520,
    seed: 20261206,

    palette: {
      wall: '#6b4a2f',
      wallDark: '#54371f',
      floor: '#7a5233',
      floorDark: '#5f3d24',
      skyTop: '#1b2a4a',
      skyMid: '#4a3a5e',
      skyLow: '#e8935a',
      sea: '#16283e',
      brass: '#c9962e',
      brassDark: '#8a6420',
      gold: '#f2c14e',
      teal: '#2e7f7a',
      tealDark: '#1f5b57',
      cream: '#f4e8d0',
      ink: '#241a12',
      panel: '#2b1d12',
      panelEdge: '#4a3220',
    },

    // Hotspot rectangles in scene coordinates, with the floor x Mira walks to.
    hotspots: {
      window: { x: 1010, y: 55, w: 190, h: 165, floorX: 1105, name: 'Storm Window', verb: 'look out' },
      shelf: { x: 470, y: 80, w: 240, h: 200, floorX: 590, name: 'Book and Map Shelf', verb: 'read' },
      lantern: { x: 170, y: 300, w: 160, h: 175, floorX: 250, name: 'Brass Lantern', verb: 'light it' },
      chest: { x: 870, y: 410, w: 220, h: 135, floorX: 980, name: 'Locked Sea Chest', verb: 'open it' },
      door: { x: 585, y: 290, w: 120, h: 255, floorX: 645, name: 'Cottage Door', verb: 'open it' },
      bram: { x: 745, y: 420, w: 70, h: 125, floorX: 780, name: 'Old Bram', verb: 'talk' },
    },

    // Inventory slot geometry, shared by render and input.
    inventory: {
      slotSize: 64,
      slotY: 648,
      firstSlotX: 24,
      slotGap: 84,
    },

    rain: rain,
    books: books,
    planks: planks,
    sparkles: sparkles,
  };
})();
