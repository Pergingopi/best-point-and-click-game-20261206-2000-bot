// hotspots.js — the geometry of the cottage: which hotspot covers a
// point, what a hovered hotspot is called, and where the pocket slots
// sit. It answers "where" and "what is it"; the puzzle chain in
// puzzles.js answers "what happens when Mira gets there".
(function () {
  var Mira = window.Mira || (window.Mira = {});

  Mira.world = {
    // Which hotspot, if any, covers a point of the scene.
    hotspotAt: function (x, y) {
      var hotspots = Mira.config.hotspots;
      var ids = ['window', 'shelf', 'lantern', 'chest', 'door', 'bram'];
      for (var k = 0; k < ids.length; k++) {
        var h = hotspots[ids[k]];
        if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return ids[k];
      }
      return null;
    },

    // The tooltip a hovered hotspot shows: its name and what it answers.
    hotspotTip: function (id) {
      var h = Mira.config.hotspots[id];
      if (!h) return '';
      if (id === 'door' && Mira.state.doorOpen) return 'Great Lens — light the beam';
      if (id === 'door' && Mira.state.prismFitted) return 'Cottage Door — open the way';
      if (id === 'lantern' && Mira.state.lanternLit) return 'Brass Lantern — lit';
      return h.name + ' — ' + h.verb;
    },

    // The rectangle the inventory slot `index` occupies, for input and render.
    inventorySlot: function (index) {
      var inv = Mira.config.inventory;
      return {
        x: inv.firstSlotX + index * inv.slotGap,
        y: inv.slotY,
        w: inv.slotSize,
        h: inv.slotSize,
      };
    },

    inventorySlotAt: function (x, y) {
      var n = Mira.state.inventory.length;
      for (var k = 0; k < n; k++) {
        var r = Mira.world.inventorySlot(k);
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return k;
      }
      return -1;
    },
  };
})();
