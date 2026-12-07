// render-chars.js — the two people in the cottage: Mira, the young
// keeper in her teal coat, and Old Bram, hunched over his cane by the
// door. Both are drawn from the same clock as the room, so they bob,
// sway and walk in time with it.
(function () {
  var Mira = window.Mira || (window.Mira = {});

  function drawMira(ctx, t) {
    var m = Mira.state.mira;
    var p = Mira.config.palette;
    var bob = m.walking ? Math.abs(Math.sin(t / 90)) * 3 : Math.sin(t / 900) * 1;
    var x = m.x;
    var feet = Mira.config.floorY - bob * 0.3;
    ctx.save();
    ctx.translate(x, feet);
    ctx.scale(m.facing, 1);
    // Shadow.
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(0, 2, 22, 5, 0, 0, 6.2832);
    ctx.fill();
    // Boots and legs.
    ctx.fillStyle = '#3a2a1a';
    var step = m.walking ? Math.sin(t / 90) * 7 : 0;
    ctx.fillRect(-12 + step, -22, 9, 22);
    ctx.fillRect(3 - step, -22, 9, 22);
    // Teal coat.
    ctx.fillStyle = p.teal;
    ctx.beginPath();
    ctx.moveTo(-17, -78);
    ctx.lineTo(17, -78);
    ctx.lineTo(21, -20);
    ctx.lineTo(-21, -20);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = p.tealDark;
    ctx.fillRect(-21, -34, 42, 5);
    // Brass buttons and collar.
    ctx.fillStyle = p.brass;
    ctx.beginPath();
    ctx.arc(0, -66, 2.5, 0, 6.2832);
    ctx.arc(0, -54, 2.5, 0, 6.2832);
    ctx.arc(0, -42, 2.5, 0, 6.2832);
    ctx.fill();
    // Arm, reaching a little forward.
    ctx.fillStyle = p.tealDark;
    ctx.fillRect(12, -74, 7, 30);
    // Head, hair and bun.
    ctx.fillStyle = '#e8b98a';
    ctx.beginPath();
    ctx.arc(2, -88, 11, 0, 6.2832);
    ctx.fill();
    ctx.fillStyle = '#4a2e18';
    ctx.beginPath();
    ctx.arc(0, -91, 11.5, Math.PI * 0.95, Math.PI * 2.05);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-8, -100, 6, 0, 6.2832);
    ctx.fill();
    // Eye, looking the way she faces.
    ctx.fillStyle = '#241a12';
    ctx.beginPath();
    ctx.arc(7, -89, 1.8, 0, 6.2832);
    ctx.fill();
    ctx.restore();
  }

  function drawBram(ctx, t) {
    var p = Mira.config.palette;
    var x = 780;
    var feet = Mira.config.floorY;
    var sway = Math.sin(t / 1200) * 1.5;
    ctx.save();
    ctx.translate(x + sway, feet);
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(0, 2, 24, 5, 0, 0, 6.2832);
    ctx.fill();
    // Cane.
    ctx.strokeStyle = '#8a6d4a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(24, -96);
    ctx.lineTo(28, 0);
    ctx.stroke();
    // Boots.
    ctx.fillStyle = '#2e2118';
    ctx.fillRect(-13, -20, 10, 20);
    ctx.fillRect(3, -20, 10, 20);
    // Long grey-brown coat, hunched.
    ctx.fillStyle = '#6e6258';
    ctx.beginPath();
    ctx.moveTo(-19, -92);
    ctx.lineTo(15, -92);
    ctx.lineTo(23, -18);
    ctx.lineTo(-23, -18);
    ctx.closePath();
    ctx.fill();
    // White beard.
    ctx.fillStyle = '#e8e4da';
    ctx.beginPath();
    ctx.moveTo(-8, -96);
    ctx.lineTo(10, -96);
    ctx.lineTo(2, -66);
    ctx.closePath();
    ctx.fill();
    // Head and flat cap.
    ctx.fillStyle = '#d9a97e';
    ctx.beginPath();
    ctx.arc(0, -102, 11, 0, 6.2832);
    ctx.fill();
    ctx.fillStyle = '#4a3a2e';
    ctx.beginPath();
    ctx.arc(0, -106, 12, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(-13, -108, 26, 4);
    // Eye.
    ctx.fillStyle = '#241a12';
    ctx.beginPath();
    ctx.arc(5, -103, 1.8, 0, 6.2832);
    ctx.fill();
    ctx.restore();
  }

  Mira.render = Mira.render || {};
  Mira.render.paintCharacters = function (ctx, t) {
    drawBram(ctx, t);
    drawMira(ctx, t);
  };
})();
