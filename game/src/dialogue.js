// dialogue.js — every word in the game. Old Bram remembers the whole
// chain: his line changes at every step, and his hints always point at the
// next honest move, never at a combination that is not the story.
(function () {
  var Mira = window.Mira || (window.Mira = {});

  var BRAM_LINES = [
    // step 0 — the lantern is cold.
    'The storm took our light, Mira. That lantern has been cold since dusk. A match would wake it.',
    // step 1 — the lantern burns; the code is etched on the chest.
    'Ah — look! The lamplight etches numbers on the chest lid... 2-4-1. The old keeper\u2019s code, plain as day.',
    // step 2 — the prism is found.
    'A Glass Prism! The great lens above drinks light through one of those. Fit it where the lantern shines.',
    // step 3 — the prism is fitted; the light points at the door.
    'The prism catches the flame — see how it throws a bright finger at the door? The lens room waits beyond it.',
    // step 4 — the door stands open; the lens is dark.
    'There she is — the great lens, dark as a held breath. Give her the light, Mira!',
    // step 5 — the beam is lit. The win line.
    'The beam! The beam is lit! Ships will see us tonight, Mira. You did it, keeper.',
  ];

  var HINTS = [
    'Light the lantern, Mira. You carry a matchbox in your pocket.',
    'The code is 2-4-1, etched on the chest. Your brass key fits its lock.',
    'Fit the prism into the lantern\u2019s light. It wants to shine.',
    'The door remembers the way now. Open it.',
    'Light the great lens, Mira. The beam is the whole of it.',
    'The beam burns bright. The night is ours again.',
  ];

  var WRONG_USE = {
    'matchbox:chest': 'The chest will not burn open — and Bram would have words about the scorch marks.',
    'matchbox:door': 'A lit match will not unstick that door.',
    'matchbox:shelf': 'Best not to take a flame to the old charts.',
    'matchbox:window': 'The rain would laugh at one little match.',
    'key:lantern': 'The lantern has no keyhole.',
    'key:shelf': 'No lock on the shelf — the books are free for the reading.',
    'key:window': 'The window is not locked. It is only stormy.',
    'key:door': 'The door is not locked. It is stuck — something else holds it.',
    'prism:chest': 'The prism is no key, and the chest is already open.',
    'prism:shelf': 'The prism belongs in the light, not among the books.',
    'prism:window': 'The prism needs the lantern\u2019s flame, not the storm\u2019s grey.',
    'prism:door': 'The prism belongs in the light, not in the door.',
  };

  Mira.dialogue = {
    bramLine: function (step) {
      return BRAM_LINES[Math.max(0, Math.min(step, BRAM_LINES.length - 1))];
    },

    hintFor: function (step) {
      return HINTS[Math.max(0, Math.min(step, HINTS.length - 1))];
    },

    wrongUse: function (item, hotspot) {
      return WRONG_USE[item + ':' + hotspot] || 'That does not work here.';
    },

    // What Mira finds when she looks at a hotspot with empty hands.
    examine: function (id) {
      var s = Mira.state;
      if (id === 'lantern') {
        if (s.lanternLit) return 'The lantern burns warm and steady. By its light, numbers glint on the chest lid: 2-4-1.';
        return 'A brass lantern, cold and dark. Its glass is etched with a maker\u2019s mark: a tiny lighthouse.';
      }
      if (id === 'chest') {
        if (s.chestOpen) return 'The chest stands open — straw, old rope, and the smell of salt. The prism is in your pocket now.';
        if (s.codeKnown) return 'Locked. The lid is etched 2-4-1, the keeper\u2019s code. The keyhole is brass, and your key is brass too.';
        return 'A sea chest, locked tight with a brass lock. Barnacles on the hinges — it has been shut for years.';
      }
      if (id === 'shelf') {
        if (s.step >= 2) return 'The logbook\u2019s last line: \u201cFit the prism where the lantern shines, and the door will remember the way.\u201d';
        return 'Charts of the coast, a logbook, and a note in the keeper\u2019s hand: \u201cthe lens drinks light through glass\u201d.';
      }
      if (id === 'window') {
        return 'Rain lashes the glass. Beyond the cliff the sea is black — no ship will find the rocks without the beam.';
      }
      if (id === 'door') {
        if (s.doorOpen) return 'The stair winds up to the great lens, dark as a held breath. It only waits for the light.';
        if (s.prismFitted) return 'The door to the lens room. The prism\u2019s light fingers its edges — it will open now.';
        return 'The door to the lens room. It sticks fast, as if the lighthouse itself is holding its breath.';
      }
      if (id === 'bram') {
        return Mira.dialogue.bramLine(s.step);
      }
      return 'Nothing more to see here.';
    },
  };
})();
