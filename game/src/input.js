// input.js — mouse and keyboard, the two hands of a point-and-click game.
// A click on a hotspot sends Mira walking there and runs the action when
// she arrives; a click on a pocket object selects it; keys 1-3, Esc and H
// do the same work from the keyboard. The cursor always says what answers.
(function () {
  var Mira = window.Mira || (window.Mira = {});

  // Canvas coordinates for a pointer event, whatever the page's scale.
  function eventPoint(canvas, event) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * Mira.config.width,
      y: ((event.clientY - rect.top) / rect.height) * Mira.config.height,
    };
  }

  // Send Mira walking to a floor x, with an action queued for her arrival.
  // When she is already standing there, the action answers at once instead
  // of waiting on a walk that will never start.
  function walkTo(floorX, pending) {
    var m = Mira.state.mira;
    m.targetX = Math.max(60, Math.min(1220, floorX));
    m.facing = m.targetX >= m.x ? 1 : -1;
    m.walking = Math.abs(m.targetX - m.x) > 4;
    Mira.state.pending = pending || null;
    if (!m.walking && pending) Mira.world.runPending();
  }

  function selectItem(index) {
    var item = Mira.state.inventory[index];
    if (!item) return;
    Mira.state.selected = Mira.state.selected === item ? null : item;
    Mira.audio.tock();
  }

  Mira.input = {
    // Hover: which hotspot or pocket slot the pointer rests on, for the
    // cursor, the tooltip and the brightened halo.
    updateHover: function (canvas, event) {
      var s = Mira.state;
      var pt = eventPoint(canvas, event);
      s.mouse.x = pt.x;
      s.mouse.y = pt.y;
      s.mouse.inside = true;
      if (s.scene !== 'play') {
        s.hover = null;
        canvas.style.cursor = 'pointer';
        return;
      }
      var slot = Mira.world.inventorySlotAt(pt.x, pt.y);
      if (slot >= 0 && s.inventory[slot]) {
        s.hover = 'inv:' + slot;
        canvas.style.cursor = 'pointer';
        return;
      }
      var hot = Mira.world.hotspotAt(pt.x, pt.y);
      s.hover = hot;
      canvas.style.cursor = hot ? 'pointer' : 'default';
    },

    clearHover: function (canvas) {
      Mira.state.mouse.inside = false;
      Mira.state.hover = null;
      canvas.style.cursor = 'default';
    },

    // A click anywhere: title, pocket, hotspot, or plain floor to walk to.
    click: function (canvas, event) {
      var s = Mira.state;
      Mira.audio.unlock();
      var pt = eventPoint(canvas, event);
      if (s.scene === 'title') {
        Mira.newGame();
        Mira.advanceTo(0);
        Mira.audio.chime();
        return;
      }
      if (s.win) {
        Mira.newGame();
        Mira.advanceTo(0);
        return;
      }
      var slot = Mira.world.inventorySlotAt(pt.x, pt.y);
      if (slot >= 0) {
        selectItem(slot);
        return;
      }
      var hot = Mira.world.hotspotAt(pt.x, pt.y);
      if (hot) {
        var h = Mira.config.hotspots[hot];
        var pending = s.selected
          ? { kind: 'use', hotspot: hot, item: s.selected }
          : { kind: 'examine', hotspot: hot, item: null };
        if (s.selected) s.selected = null;
        Mira.audio.tock();
        walkTo(h.floorX, pending);
        return;
      }
      // Plain floor: walk there, and drop whatever was queued.
      if (pt.y < Mira.config.sceneHeight) {
        walkTo(pt.x, null);
      }
    },

    // Keys: 1-3 pick a pocket object, Esc cancels, H asks Bram for a
    // hint, R starts over after the win, Enter begins from the title.
    key: function (event) {
      var s = Mira.state;
      var k = event.key;
      if (k === 'Enter' || k === ' ') {
        if (s.scene === 'title') {
          Mira.newGame();
          Mira.advanceTo(0);
          Mira.audio.chime();
        }
        return;
      }
      if (s.scene !== 'play') return;
      if (k >= '1' && k <= '3') {
        Mira.audio.unlock();
        selectItem(Number(k) - 1);
        return;
      }
      if (k === 'Escape') {
        s.selected = null;
        return;
      }
      if (k === 'h' || k === 'H') {
        Mira.setDialogue('Old Bram', Mira.dialogue.hintFor(s.step));
        s.hintShown++;
        Mira.audio.tock();
        return;
      }
      if ((k === 'r' || k === 'R') && s.win) {
        Mira.newGame();
        Mira.advanceTo(0);
      }
    },

    // Wire the canvas and the keyboard to the handlers above.
    attach: function (canvas) {
      canvas.addEventListener('mousemove', function (event) {
        Mira.input.updateHover(canvas, event);
      });
      canvas.addEventListener('mouseleave', function () {
        Mira.input.clearHover(canvas);
      });
      canvas.addEventListener('click', function (event) {
        Mira.input.click(canvas, event);
      });
      window.addEventListener('keydown', function (event) {
        Mira.input.key(event);
      });
    },
  };
})();
