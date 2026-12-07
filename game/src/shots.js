// shots.js — staging for the four screenshots, driven by the page's
// `?shot=` query: title, play, puzzle, win. Each one sets the exact state
// the shot needs — scene, step, Mira's place, Bram's line — and freezes
// the clock, so the same shot renders the same pixels every time.
(function () {
  var Mira = window.Mira || (window.Mira = {});

  // The clock every animation reads: frozen in a staged shot, live in play.
  Mira.clock = {
    frozenAt: null,
    now: function () {
      if (Mira.clock.frozenAt !== null) return Mira.clock.frozenAt;
      return performance.now();
    },
  };

  function stagePlay() {
    // Mid-game: two objects in the pocket, a line from Bram, Mira by the table.
    Mira.newGame();
    Mira.advanceTo(0);
    Mira.state.mira.x = 480;
    Mira.state.mira.targetX = 480;
  }

  function stagePuzzle() {
    // The prism moment: lantern lit, chest open, prism in hand and chosen.
    Mira.newGame();
    Mira.state.lanternLit = true;
    Mira.state.chestOpen = true;
    Mira.state.codeKnown = true;
    Mira.giveItem('prism');
    Mira.state.selected = 'prism';
    Mira.state.mira.x = 300;
    Mira.state.mira.targetX = 300;
    Mira.advanceTo(2);
  }

  function stageWin() {
    // The beam is lit and the banner is up: every link of the chain closed.
    Mira.newGame();
    Mira.state.lanternLit = true;
    Mira.state.chestOpen = true;
    Mira.state.codeKnown = true;
    Mira.state.prismFitted = true;
    Mira.state.doorOpen = true;
    Mira.state.beamLit = true;
    Mira.state.win = true;
    Mira.giveItem('prism');
    Mira.state.mira.x = 640;
    Mira.state.mira.targetX = 640;
    Mira.advanceTo(5);
  }

  // Read ?shot= once at load; returns the shot name, or null for live play.
  Mira.shots = {
    apply: function () {
      var params = new URLSearchParams(window.location.search);
      var shot = params.get('shot');
      if (!shot) return null;
      Mira.clock.frozenAt = 1400;
      if (shot === 'title') {
        // Title as the player first sees it: the room behind the words.
        Mira.state.scene = 'title';
      } else if (shot === 'play') {
        stagePlay();
      } else if (shot === 'puzzle') {
        stagePuzzle();
      } else if (shot === 'win') {
        stageWin();
      }
      return shot;
    },
  };
})();
