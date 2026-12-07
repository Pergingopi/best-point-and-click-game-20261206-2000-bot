// render-hud.js — everything drawn over the room: the pulsing halos
// that mark usable hotspots, the dialogue bar, the pocket strip with
// its object icons, the hover tooltip, and the title and win screens.
// It also owns the frame's draw order: scene, characters, then HUD.
(function () {
  var Mira = window.Mira || (window.Mira = {});

  function drawHotspotHalos(ctx, t) {
    var c = Mira.config;
    var ids = ['window', 'shelf', 'lantern', 'chest', 'door'];
    for (var k = 0; k < ids.length; k++) {
      var id = ids[k];
      var r = c.hotspots[id];
      var hovered = Mira.state.hover === id;
      var pulse = 0.30 + 0.14 * Math.sin(t / 600 + k * 1.3);
      ctx.strokeStyle = 'rgba(242,193,78,' + (hovered ? 0.95 : pulse) + ')';
      ctx.lineWidth = hovered ? 3 : 2;
      Mira.canvas.roundRectPath(ctx, r.x, r.y, r.w, r.h, 10);
      ctx.stroke();
      // Three seeded sparkles that shimmer over each hotspot.
      for (var s = 0; s < 3; s++) {
        var sp = c.sparkles[(k * 3 + s) % c.sparkles.length];
        var sx = r.x + 14 + sp.dx * (r.w - 28);
        var sy = r.y + 14 + sp.dy * (r.h - 28);
        var a = 0.35 + 0.3 * Math.sin(t / 500 + sp.phase);
        ctx.strokeStyle = 'rgba(255,240,190,' + a.toFixed(3) + ')';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(sx - sp.size, sy);
        ctx.lineTo(sx + sp.size, sy);
        ctx.moveTo(sx, sy - sp.size);
        ctx.lineTo(sx, sy + sp.size);
        ctx.stroke();
      }
    }
  }

  function drawDialogueBar(ctx) {
    var c = Mira.config;
    var p = c.palette;
    var s = Mira.state;
    var d = s.dialogue;
    ctx.fillStyle = p.panel;
    ctx.fillRect(0, c.dialogueY, 1280, c.dialogueHeight);
    ctx.fillStyle = p.gold;
    ctx.fillRect(0, c.dialogueY, 1280, 3);
    ctx.fillStyle = p.gold;
    ctx.font = 'bold 17px ' + Mira.canvas.SERIF;
    ctx.textAlign = 'left';
    ctx.fillText(d.speaker + ':', 24, c.dialogueY + 26);
    var text = d.text;
    if (!text && s.scene === 'title') text = Mira.dialogue.bramLine(0);
    if (!text) text = 'Click a hotspot to explore. Press H when you are stuck.';
    ctx.fillStyle = p.cream;
    ctx.font = '19px ' + Mira.canvas.SERIF;
    var lines = Mira.canvas.wrapText(ctx, text, 1232);
    for (var k = 0; k < Math.min(lines.length, 2); k++) {
      ctx.fillText(lines[k], 24, c.dialogueY + 54 + k * 24);
    }
  }

  function drawItemIcon(ctx, id, x, y, size) {
    var p = Mira.config.palette;
    var cx = x + size / 2;
    var cy = y + size / 2;
    if (id === 'key') {
      ctx.strokeStyle = p.gold;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx - 8, cy - 6, 8, 0, 6.2832);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 1, cy - 1);
      ctx.lineTo(cx + 14, cy + 12);
      ctx.moveTo(cx + 8, cy + 6);
      ctx.lineTo(cx + 5, cy + 12);
      ctx.moveTo(cx + 12, cy + 10);
      ctx.lineTo(cx + 9, cy + 16);
      ctx.stroke();
    } else if (id === 'matchbox') {
      ctx.fillStyle = '#93392f';
      Mira.canvas.roundRectPath(ctx, cx - 15, cy - 10, 30, 20, 3);
      ctx.fill();
      ctx.fillStyle = '#f4e8d0';
      ctx.fillRect(cx - 15, cy - 4, 30, 5);
      ctx.strokeStyle = '#e8c98a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy - 10);
      ctx.lineTo(cx - 14, cy - 18);
      ctx.moveTo(cx + 8, cy - 10);
      ctx.lineTo(cx + 12, cy - 17);
      ctx.stroke();
      ctx.fillStyle = '#93392f';
      ctx.beginPath();
      ctx.arc(cx - 14, cy - 19, 2.5, 0, 6.2832);
      ctx.arc(cx + 12, cy - 18, 2.5, 0, 6.2832);
      ctx.fill();
    } else if (id === 'prism') {
      var grad = ctx.createLinearGradient(cx - 12, cy + 10, cx + 12, cy - 12);
      grad.addColorStop(0, '#bfe3ff');
      grad.addColorStop(0.5, '#ffffff');
      grad.addColorStop(1, '#ffd9ec');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 14);
      ctx.lineTo(cx - 14, cy + 12);
      ctx.lineTo(cx + 14, cy + 12);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  function drawInventoryStrip(ctx) {
    var c = Mira.config;
    var p = c.palette;
    var s = Mira.state;
    ctx.fillStyle = '#241a12';
    ctx.fillRect(0, c.inventoryY, 1280, c.inventoryHeight);
    ctx.fillStyle = p.gold;
    ctx.fillRect(0, c.inventoryY, 1280, 2);
    ctx.fillStyle = 'rgba(244,232,208,0.6)';
    ctx.font = 'bold 12px ' + Mira.canvas.SANS;
    ctx.textAlign = 'left';
    // The label sits right of the three slots, clear of them.
    ctx.fillText('POCKET', 280, c.inventoryY + 36);
    var labels = { key: 'Key', matchbox: 'Matches', prism: 'Prism' };
    var total = 3;
    for (var k = 0; k < total; k++) {
      var r = Mira.world.inventorySlot(k);
      var item = s.inventory[k] || null;
      ctx.fillStyle = item ? '#3a2a1a' : 'rgba(58,42,26,0.45)';
      Mira.canvas.roundRectPath(ctx, r.x, r.y, r.w, r.h, 8);
      ctx.fill();
      if (s.selected && item === s.selected) {
        ctx.strokeStyle = p.gold;
        ctx.lineWidth = 3;
        Mira.canvas.roundRectPath(ctx, r.x, r.y, r.w, r.h, 8);
        ctx.stroke();
      } else {
        ctx.strokeStyle = 'rgba(242,193,78,0.4)';
        ctx.lineWidth = 1.5;
        Mira.canvas.roundRectPath(ctx, r.x, r.y, r.w, r.h, 8);
        ctx.stroke();
      }
      if (item) {
        drawItemIcon(ctx, item, r.x + 8, r.y + 4, 40);
        ctx.fillStyle = p.cream;
        ctx.font = '11px ' + Mira.canvas.SANS;
        ctx.textAlign = 'center';
        ctx.fillText(labels[item] || item, r.x + r.w / 2, r.y + r.h - 6);
        ctx.textAlign = 'left';
      }
    }
    // A quiet reminder of the keys, on the strip's right side.
    ctx.fillStyle = 'rgba(244,232,208,0.55)';
    ctx.font = '13px ' + Mira.canvas.SANS;
    ctx.textAlign = 'right';
    ctx.fillText('Click a hotspot to walk there  ·  1 / 2 / 3 select an object  ·  Esc cancel  ·  H hint', 1256, c.inventoryY + 44);
    ctx.textAlign = 'left';
  }

  function drawTooltip(ctx) {
    var s = Mira.state;
    if (!s.mouse.inside || !s.hover || typeof s.hover !== 'string') return;
    var tip = Mira.world.hotspotTip(s.hover);
    if (!tip) return;
    ctx.font = '14px ' + Mira.canvas.SANS;
    var w = ctx.measureText(tip).width + 20;
    var x = Math.min(s.mouse.x + 16, 1280 - w - 8);
    var y = Math.min(s.mouse.y + 18, 700);
    ctx.fillStyle = 'rgba(20,12,6,0.92)';
    Mira.canvas.roundRectPath(ctx, x, y, w, 26, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(242,193,78,0.8)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#f4e8d0';
    ctx.textAlign = 'left';
    ctx.fillText(tip, x + 10, y + 18);
  }

  function drawTitleScreen(ctx, t) {
    var p = Mira.config.palette;
    ctx.fillStyle = 'rgba(18,11,6,0.72)';
    ctx.fillRect(0, 0, 1280, 560);
    ctx.textAlign = 'center';
    ctx.fillStyle = p.gold;
    ctx.font = '34px ' + Mira.canvas.SERIF;
    ctx.fillText('M I R A   A N D   T H E', 640, 190);
    ctx.fillStyle = '#f4e8d0';
    ctx.font = 'bold 62px ' + Mira.canvas.SERIF;
    ctx.fillText('CLOCKWORK LIGHTHOUSE', 640, 258);
    ctx.fillStyle = p.cream;
    ctx.font = '20px ' + Mira.canvas.SERIF;
    ctx.fillText('A point-and-click tale of one keeper, one lantern, and a storm.', 640, 306);
    // The blink never fades below 0.6: a staged shot freezes the clock,
    // and a frozen blink at its dimmest would hide the invitation.
    var blink = Math.max(0.6, 0.55 + 0.45 * Math.sin(t / 300));
    ctx.fillStyle = 'rgba(242,193,78,' + blink.toFixed(3) + ')';
    ctx.font = 'bold 24px ' + Mira.canvas.SERIF;
    ctx.fillText('Click to begin', 640, 372);
    ctx.fillStyle = 'rgba(244,232,208,0.75)';
    ctx.font = '15px ' + Mira.canvas.SANS;
    ctx.fillText('Click to walk  ·  pick up objects in your pocket  ·  1 / 2 select  ·  H hint', 640, 410);
    ctx.textAlign = 'left';
  }

  function drawWinBanner(ctx) {
    var p = Mira.config.palette;
    ctx.fillStyle = 'rgba(18,11,6,0.55)';
    ctx.fillRect(0, 0, 1280, 560);
    ctx.fillStyle = '#2b1d12';
    Mira.canvas.roundRectPath(ctx, 330, 170, 620, 190, 14);
    ctx.fill();
    ctx.strokeStyle = p.gold;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = p.gold;
    ctx.font = 'bold 44px ' + Mira.canvas.SERIF;
    ctx.fillText('THE LIGHT IS LIT!', 640, 238);
    ctx.fillStyle = p.cream;
    ctx.font = '20px ' + Mira.canvas.SERIF;
    ctx.fillText('Mira saved the ships tonight.', 640, 284);
    ctx.fillStyle = 'rgba(244,232,208,0.75)';
    ctx.font = '15px ' + Mira.canvas.SANS;
    ctx.fillText('Press R to play again', 640, 322);
    ctx.textAlign = 'left';
  }

  Mira.render = Mira.render || {};
  Mira.render.draw = function (ctx) {
    var t = Mira.clock.now();
    var s = Mira.state;
    Mira.render.paintScene(ctx, t);
    Mira.render.paintCharacters(ctx, t);
    if (s.scene === 'play') drawHotspotHalos(ctx, t);
    drawDialogueBar(ctx);
    drawInventoryStrip(ctx);
    drawTooltip(ctx);
    if (s.scene === 'title') drawTitleScreen(ctx, t);
    if (s.win) drawWinBanner(ctx);
  };
})();
