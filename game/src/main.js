// main.js — the game loop and the glue: find the canvas, stage a shot
// when one is asked for, walk Mira toward her target, run the action she
// walked to, and paint the room sixty times a second. It also leaves a
// small test handle on the window, so a headless browser can drive the
// very same clicks a player makes.
(function () {
  var Mira = window.Mira || (window.Mira = {});

  var canvas = document.getElementById('game');
  var ctx = canvas.getContext('2d');
  var last = 0;

  function update(dt) {
    var s = Mira.state;
    var m = s.mira;
    if (!m.walking) return;
    var step = (Mira.config.walkSpeed * dt) / 1000;
    var dx = m.targetX - m.x;
    if (Math.abs(dx) <= step) {
      m.x = m.targetX;
      m.walking = false;
      Mira.world.runPending();
    } else {
      m.x += dx > 0 ? step : -step;
      m.facing = dx > 0 ? 1 : -1;
    }
  }

  function frame(now) {
    if (last === 0) last = now;
    var dt = Math.min(now - last, 100);
    last = now;
    if (Mira.state.scene === 'play') update(dt);
    Mira.render.draw(ctx);
    requestAnimationFrame(frame);
  }

  // A handle for headless play-tests: the same handlers a real click calls.
  // `state` is a getter: newGame replaces the state object, and the handle
  // must always show the live one.
  window.MiraGame = {
    config: Mira.config,
    get state() {
      return Mira.state;
    },
    clickAt: function (x, y) {
      var rect = canvas.getBoundingClientRect();
      var event = new MouseEvent('click', {
        clientX: rect.left + (x / Mira.config.width) * rect.width,
        clientY: rect.top + (y / Mira.config.height) * rect.height,
        bubbles: true,
      });
      canvas.dispatchEvent(event);
    },
    pressKey: function (key) {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: key, bubbles: true }));
    },
    start: function () {
      Mira.newGame();
      Mira.advanceTo(0);
    },
  };

  Mira.shots.apply();
  Mira.input.attach(canvas);
  requestAnimationFrame(frame);
})();
