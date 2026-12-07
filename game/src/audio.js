// audio.js — the game's whole soundtrack, synthesized live with WebAudio:
// no audio files, no network, nothing to load. The context is created on
// the first real gesture, so a silent browser never hears a complaint.
(function () {
  var Mira = window.Mira || (window.Mira = {});

  var ctx = null;
  var master = null;

  function ensureContext() {
    if (ctx) return true;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.16;
      master.connect(ctx.destination);
      return true;
    } catch (err) {
      return false;
    }
  }

  function tone(freq, dur, type, vol, delay) {
    if (!ensureContext()) return;
    try {
      var t0 = ctx.currentTime + (delay || 0);
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol || 0.5, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(master);
      osc.start(t0);
      osc.stop(t0 + dur + 0.05);
    } catch (err) {
      // A sound that cannot play is never a reason to stop the game.
    }
  }

  Mira.audio = {
    // Called on the first pointer or key gesture, so the context is allowed.
    unlock: function () {
      ensureContext();
      if (ctx && ctx.state === 'suspended') {
        try {
          ctx.resume();
        } catch (err) {
          // Staying silent is fine.
        }
      }
    },

    // A soft click for walking, looking and picking up.
    tock: function () {
      tone(660, 0.07, 'triangle', 0.35);
    },

    // A warm two-note chime when a link of the chain closes.
    chime: function () {
      tone(523.25, 0.22, 'sine', 0.5);
      tone(783.99, 0.34, 'sine', 0.45, 0.09);
    },

    // A low knock for a locked door or a wrong use.
    knock: function () {
      tone(140, 0.12, 'square', 0.3);
    },

    // The win arpeggio: the beam going out over the sea.
    win: function () {
      var notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      for (var k = 0; k < notes.length; k++) {
        tone(notes[k], 0.5, 'sine', 0.45, k * 0.12);
      }
      tone(261.63, 1.1, 'triangle', 0.3, 0.1);
    },
  };
})();
