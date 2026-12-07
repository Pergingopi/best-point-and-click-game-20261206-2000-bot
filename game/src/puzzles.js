// puzzles.js — the puzzle chain itself. Every hotspot answers in
// exactly one place: `examineHotspot` for empty hands, `useItemOn` for
// a carried object. The chain runs lantern -> code -> chest -> prism ->
// lantern light -> door -> great beam, and no step can be skipped.
(function () {
  var Mira = window.Mira || (window.Mira = {});

  // Empty hands on a hotspot: look, or take the story's next step.
  Mira.world.examineHotspot = function (id) {
    var s = Mira.state;
    if (id === 'door' && s.prismFitted && !s.doorOpen) {
      Mira.world.openLensRoomDoor();
      return;
    }
    if (id === 'door' && s.doorOpen && !s.beamLit) {
      Mira.world.lightGreatBeam();
      return;
    }
    Mira.setDialogue('Mira', Mira.dialogue.examine(id));
    Mira.audio.tock();
  };

  // A carried object on a hotspot: the puzzle chain, one honest link each.
  Mira.world.useItemOn = function (item, hotspot) {
    var s = Mira.state;
    if (item === 'matchbox' && hotspot === 'lantern') {
      if (s.lanternLit) {
        Mira.setDialogue('Mira', 'The lantern already burns.');
        Mira.audio.tock();
        return;
      }
      s.lanternLit = true;
      s.codeKnown = true;
      Mira.audio.chime();
      Mira.advanceTo(1);
      return;
    }
    if (item === 'key' && hotspot === 'chest') {
      if (s.chestOpen) {
        Mira.setDialogue('Mira', 'The chest is already open.');
        Mira.audio.tock();
        return;
      }
      s.chestOpen = true;
      Mira.giveItem('prism');
      Mira.audio.chime();
      Mira.advanceTo(2);
      return;
    }
    if (item === 'prism' && hotspot === 'lantern') {
      if (s.prismFitted) {
        Mira.setDialogue('Mira', 'The prism is already set in the lantern\u2019s glow.');
        Mira.audio.tock();
        return;
      }
      if (!s.lanternLit) {
        Mira.setDialogue('Mira', 'The prism needs living light to catch. Light the lantern first.');
        Mira.audio.tock();
        return;
      }
      s.prismFitted = true;
      Mira.audio.chime();
      Mira.advanceTo(3);
      return;
    }
    Mira.setDialogue('Mira', Mira.dialogue.wrongUse(item, hotspot));
    Mira.audio.tock();
  };

  // The prism's light has found the door: the way to the lens room opens.
  Mira.world.openLensRoomDoor = function () {
    Mira.state.doorOpen = true;
    Mira.audio.chime();
    Mira.advanceTo(4);
  };

  // The last click: the great lens drinks the lantern's light, and the
  // beam goes out over the sea. The game is won.
  Mira.world.lightGreatBeam = function () {
    Mira.state.beamLit = true;
    Mira.state.win = true;
    Mira.audio.win();
    Mira.advanceTo(5);
  };

  // Run the action Mira walked to: examine with empty hands, or use the
  // object she carries. Called by the main loop when she arrives.
  Mira.world.runPending = function () {
    var p = Mira.state.pending;
    Mira.state.pending = null;
    if (!p) return;
    if (p.kind === 'use' && p.item) Mira.world.useItemOn(p.item, p.hotspot);
    else Mira.world.examineHotspot(p.hotspot);
  };
})();
