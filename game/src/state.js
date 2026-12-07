// state.js — the whole game state in one object, plus the small helpers
// that move it forward: starting over, carrying items, and stepping the
// puzzle chain. Old Bram's memory lives here too: `step` is the single
// number every line of his dialogue keys off.
(function () {
  var Mira = window.Mira || (window.Mira = {});

  var ITEM_NAMES = {
    key: 'Brass Key',
    matchbox: 'Matchbox',
    prism: 'Glass Prism',
  };

  function freshState() {
    return {
      scene: 'title', // 'title' | 'play'
      step: 0, // 0 start, 1 lantern lit, 2 prism found, 3 prism fitted, 4 door open, 5 beam lit
      lanternLit: false,
      chestOpen: false,
      codeKnown: false,
      prismFitted: false,
      doorOpen: false,
      beamLit: false,
      win: false,
      inventory: ['key', 'matchbox'],
      selected: null,
      mira: { x: 640, targetX: 640, walking: false, facing: 1 },
      pending: null, // { kind: 'examine' | 'use', hotspot: string, item: string | null }
      dialogue: { speaker: 'Old Bram', text: '' },
      hover: null, // hotspot id, 'inv:0'.., or null
      mouse: { x: 0, y: 0, inside: false },
      hintShown: 0,
    };
  }

  Mira.state = freshState();

  Mira.newGame = function () {
    Mira.state = freshState();
    Mira.state.scene = 'play';
  };

  Mira.itemName = function (id) {
    return ITEM_NAMES[id] || id;
  };

  Mira.hasItem = function (id) {
    return Mira.state.inventory.indexOf(id) !== -1;
  };

  Mira.giveItem = function (id) {
    if (!Mira.hasItem(id)) Mira.state.inventory.push(id);
  };

  Mira.setDialogue = function (speaker, text) {
    Mira.state.dialogue = { speaker: speaker, text: text };
  };

  // Advance the puzzle chain to `step` and let Bram say his line for it.
  Mira.advanceTo = function (step) {
    Mira.state.step = step;
    Mira.setDialogue('Old Bram', Mira.dialogue.bramLine(step));
  };
})();
