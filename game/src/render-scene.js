// render-scene.js — the cottage itself, painted in canvas code: the
// room, the storm window, the shelf, the fireplace, the lantern table,
// the sea chest, the door to the lens room, and the two beams of light.
// No images, no fonts from the network, no randomness at draw time: the
// clock is the only thing that moves, and screenshots freeze it.
(function () {
  var Mira = window.Mira || (window.Mira = {});

  function drawRoom(ctx, t) {
    var c = Mira.config;
    var p = c.palette;
    // Walls: warm wood, darkening toward the floor.
    var wall = ctx.createLinearGradient(0, 0, 0, 505);
    wall.addColorStop(0, '#7a5636');
    wall.addColorStop(1, p.wallDark);
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, 1280, 505);
    // Wall planks.
    ctx.strokeStyle = 'rgba(0,0,0,0.18)';
    ctx.lineWidth = 2;
    for (var y = 46; y < 505; y += 46) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1280, y);
      ctx.stroke();
    }
    // Floor: boards with a seeded shade each.
    for (var k = 0; k < 9; k++) {
      var shade = c.planks[k];
      ctx.fillStyle = 'rgb(' + Math.round(122 * shade) + ',' + Math.round(82 * shade) + ',' + Math.round(51 * shade) + ')';
      ctx.fillRect(0, 505 + k * 6, 1280, 6);
    }
    ctx.fillStyle = '#3a2413';
    ctx.fillRect(0, 503, 1280, 3);
    // Rug, worn red, in front of the door.
    ctx.fillStyle = '#7a2e26';
    Mira.canvas.roundRectPath(ctx, 470, 544, 340, 14, 7);
    ctx.fill();
    ctx.fillStyle = '#a34a3a';
    Mira.canvas.roundRectPath(ctx, 490, 547, 300, 8, 4);
    ctx.fill();
  }

  function drawWindowStorm(ctx, t) {
    var c = Mira.config;
    var p = c.palette;
    var r = c.hotspots.window;
    // Dusk sky and black sea through the panes.
    var sky = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
    sky.addColorStop(0, p.skyTop);
    sky.addColorStop(0.55, p.skyMid);
    sky.addColorStop(0.85, p.skyLow);
    sky.addColorStop(1, p.sea);
    ctx.fillStyle = sky;
    ctx.fillRect(r.x + 6, r.y + 6, r.w - 12, r.h - 12);
    // A small pale moon.
    ctx.fillStyle = '#e8e0c8';
    ctx.beginPath();
    ctx.arc(r.x + 150, r.y + 32, 12, 0, 6.2832);
    ctx.fill();
    ctx.fillStyle = p.skyTop;
    ctx.beginPath();
    ctx.arc(r.x + 156, r.y + 28, 11, 0, 6.2832);
    ctx.fill();
    // Rain, falling on a fixed slant from the seeded table.
    ctx.strokeStyle = 'rgba(200,220,255,0.55)';
    ctx.lineWidth = 1.5;
    for (var k = 0; k < c.rain.length; k++) {
      var d = c.rain[k];
      var yy = r.y + 8 + ((d.y - r.y + t * d.speed) % (r.h - 16));
      ctx.beginPath();
      ctx.moveTo(d.x, yy);
      ctx.lineTo(d.x - d.len * d.slant, yy + d.len);
      ctx.stroke();
    }
    // Frame and crossbars.
    ctx.fillStyle = '#3a2413';
    ctx.fillRect(r.x, r.y, r.w, 10);
    ctx.fillRect(r.x, r.y + r.h - 10, r.w, 10);
    ctx.fillRect(r.x, r.y, 10, r.h);
    ctx.fillRect(r.x + r.w - 10, r.y, 10, r.h);
    ctx.fillRect(r.x + r.w / 2 - 4, r.y, 8, r.h);
    ctx.fillRect(r.x, r.y + r.h / 2 - 4, r.w, 8);
  }

  function drawShelf(ctx, t) {
    var c = Mira.config;
    var r = c.hotspots.shelf;
    // Two boards on the wall.
    ctx.fillStyle = '#4a2e18';
    ctx.fillRect(r.x, r.y + 118, r.w, 10);
    ctx.fillRect(r.x, r.y + 188, r.w, 10);
    // Books: seeded widths, heights and spine colours.
    var x = r.x + 8;
    for (var k = 0; k < c.books.length; k++) {
      var b = c.books[k];
      if (x + b.w > r.x + r.w - 60) break;
      ctx.save();
      ctx.translate(x + b.w / 2, r.y + 118);
      ctx.rotate(b.tilt);
      ctx.fillStyle = b.color;
      ctx.fillRect(-b.w / 2, -b.h, b.w, b.h);
      ctx.fillStyle = 'rgba(244,232,208,0.75)';
      ctx.fillRect(-b.w / 2, -b.h + 6, b.w, 3);
      ctx.restore();
      x += b.w + 2;
    }
    // A rolled map and a jar on the lower board.
    ctx.fillStyle = '#d9c9a3';
    ctx.beginPath();
    ctx.arc(r.x + 40, r.y + 172, 9, 0, 6.2832);
    ctx.fill();
    ctx.fillStyle = '#b09a6d';
    ctx.fillRect(r.x + 40, r.y + 163, 90, 18);
    ctx.fillStyle = '#2e4a6b';
    ctx.beginPath();
    ctx.arc(r.x + 190, r.y + 168, 14, 0, 6.2832);
    ctx.fill();
    ctx.fillRect(r.x + 178, r.y + 168, 24, 20);
  }

  function drawFireplace(ctx, t) {
    var p = Mira.config.palette;
    // Stone hearth at the cottage's left edge.
    ctx.fillStyle = '#5d5a55';
    ctx.fillRect(15, 330, 120, 210);
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 2;
    for (var y = 360; y < 540; y += 30) {
      ctx.beginPath();
      ctx.moveTo(15, y);
      ctx.lineTo(135, y);
      ctx.stroke();
    }
    ctx.fillStyle = '#241a12';
    ctx.fillRect(35, 420, 80, 120);
    // Fire: three tongues that flicker with the clock.
    var flick = Math.sin(t / 130) * 4 + Math.sin(t / 47) * 2;
    var flames = [
      { w: 46, h: 62 + flick, color: '#e86a1e' },
      { w: 32, h: 46 + flick * 0.7, color: '#f2a541' },
      { w: 18, h: 30 + flick * 0.5, color: '#f7dd6a' },
    ];
    for (var k = 0; k < flames.length; k++) {
      var f = flames[k];
      ctx.fillStyle = f.color;
      ctx.beginPath();
      ctx.moveTo(75 - f.w / 2, 540);
      ctx.quadraticCurveTo(75 - f.w / 2, 540 - f.h, 75, 540 - f.h - 12);
      ctx.quadraticCurveTo(75 + f.w / 2, 540 - f.h, 75 + f.w / 2, 540);
      ctx.closePath();
      ctx.fill();
    }
    // Warm glow on the wall.
    var glow = ctx.createRadialGradient(75, 480, 10, 75, 480, 150);
    glow.addColorStop(0, 'rgba(242,165,65,0.20)');
    glow.addColorStop(1, 'rgba(242,165,65,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 330, 230, 210);
    // Mantel with a candle.
    ctx.fillStyle = '#3a2413';
    ctx.fillRect(10, 318, 130, 12);
    ctx.fillStyle = '#f4e8d0';
    ctx.fillRect(120, 296, 8, 22);
    ctx.fillStyle = '#f2a541';
    ctx.beginPath();
    ctx.arc(124, 292, 4, 0, 6.2832);
    ctx.fill();
  }

  function drawTableLantern(ctx, t) {
    var c = Mira.config;
    var p = c.palette;
    var s = Mira.state;
    var r = c.hotspots.lantern;
    // A plain wooden table.
    ctx.fillStyle = '#4a2e18';
    ctx.fillRect(r.x, 400, r.w, 12);
    ctx.fillRect(r.x + 10, 412, 10, 58);
    ctx.fillRect(r.x + r.w - 20, 412, 10, 58);
    // The brass lantern, sitting on the table.
    var lx = r.x + 80;
    var ly = 400;
    // Lamplight: a soft halo only while it burns.
    if (s.lanternLit) {
      var halo = ctx.createRadialGradient(lx, ly - 40, 8, lx, ly - 40, 190);
      halo.addColorStop(0, 'rgba(242,193,78,0.42)');
      halo.addColorStop(1, 'rgba(242,193,78,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(lx - 190, ly - 230, 380, 380);
    }
    // Body: base, glass, cap, ring.
    ctx.fillStyle = p.brassDark;
    ctx.fillRect(lx - 26, ly - 8, 52, 8);
    ctx.fillStyle = s.lanternLit ? '#ffe9a8' : '#3d4450';
    ctx.fillRect(lx - 20, ly - 62, 40, 54);
    ctx.strokeStyle = p.brass;
    ctx.lineWidth = 4;
    ctx.strokeRect(lx - 20, ly - 62, 40, 54);
    ctx.beginPath();
    ctx.moveTo(lx - 20, ly - 35);
    ctx.lineTo(lx + 20, ly - 35);
    ctx.stroke();
    ctx.fillStyle = p.brass;
    ctx.beginPath();
    ctx.moveTo(lx - 24, ly - 62);
    ctx.lineTo(lx + 24, ly - 62);
    ctx.lineTo(lx + 14, ly - 78);
    ctx.lineTo(lx - 14, ly - 78);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = p.brass;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(lx, ly - 88, 10, Math.PI, 0);
    ctx.stroke();
    // Flame, flickering while lit.
    if (s.lanternLit) {
      var fh = 18 + Math.sin(t / 110) * 3;
      ctx.fillStyle = '#f7dd6a';
      ctx.beginPath();
      ctx.moveTo(lx - 7, ly - 22);
      ctx.quadraticCurveTo(lx - 7, ly - 22 - fh, lx, ly - 22 - fh - 7);
      ctx.quadraticCurveTo(lx + 7, ly - 22 - fh, lx + 7, ly - 22);
      ctx.closePath();
      ctx.fill();
    }
    // The fitted prism rides on the lantern's cap, catching the flame.
    if (s.prismFitted) {
      ctx.fillStyle = 'rgba(180,220,255,0.9)';
      ctx.beginPath();
      ctx.moveTo(lx, ly - 104);
      ctx.lineTo(lx - 13, ly - 80);
      ctx.lineTo(lx + 13, ly - 80);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  function drawSeaChest(ctx, t) {
    var c = Mira.config;
    var p = c.palette;
    var s = Mira.state;
    var r = c.hotspots.chest;
    // Lid: shut, or thrown open with the prism gone.
    if (s.chestOpen) {
      ctx.fillStyle = '#6b4423';
      ctx.save();
      ctx.translate(r.x + 8, r.y + 26);
      ctx.rotate(-0.9);
      ctx.fillRect(0, -26, 120, 26);
      ctx.restore();
      ctx.fillStyle = '#1c120a';
      ctx.fillRect(r.x + 8, r.y + 26, 204, 30);
      ctx.strokeStyle = '#c9a86a';
      ctx.lineWidth = 2;
      for (var k = 0; k < 5; k++) {
        ctx.beginPath();
        ctx.moveTo(r.x + 30 + k * 36, r.y + 30);
        ctx.lineTo(r.x + 44 + k * 36, r.y + 52);
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = '#6b4423';
      Mira.canvas.roundRectPath(ctx, r.x + 8, r.y, 204, 34, 14);
      ctx.fill();
      // The keeper's code, etched on the lid: it only shows once the
      // lantern's light falls on it.
      if (s.codeKnown) {
        ctx.fillStyle = '#241a12';
        ctx.font = 'bold 15px ' + Mira.canvas.SANS;
        ctx.textAlign = 'center';
        ctx.fillText('2 - 4 - 1', r.x + 110, r.y + 22);
        ctx.textAlign = 'left';
      }
    }
    // Body with iron bands.
    ctx.fillStyle = '#7a4e28';
    ctx.fillRect(r.x + 8, r.y + 30, 204, 92);
    ctx.fillStyle = '#3a3a3a';
    ctx.fillRect(r.x + 30, r.y + 30, 12, 92);
    ctx.fillRect(r.x + 178, r.y + 30, 12, 92);
    // Brass lock, while it is still shut.
    if (!s.chestOpen) {
      ctx.fillStyle = p.brass;
      ctx.fillRect(r.x + 98, r.y + 26, 24, 30);
      ctx.strokeStyle = p.brassDark;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(r.x + 110, r.y + 24, 9, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = p.ink;
      ctx.beginPath();
      ctx.arc(r.x + 110, r.y + 40, 4, 0, 6.2832);
      ctx.fill();
    }
  }

  function drawDoor(ctx, t) {
    var c = Mira.config;
    var p = c.palette;
    var s = Mira.state;
    var r = c.hotspots.door;
    // Frame.
    ctx.fillStyle = '#3a2413';
    ctx.fillRect(r.x - 8, r.y - 8, r.w + 16, r.h + 8);
    if (s.doorOpen) {
      // The stairwell: dark steps winding up to the great lens.
      ctx.fillStyle = '#120c07';
      ctx.fillRect(r.x, r.y, r.w, r.h);
      ctx.fillStyle = '#2b1d12';
      for (var k = 0; k < 6; k++) {
        ctx.fillRect(r.x + 8, r.y + 200 - k * 26, r.w - 16 - k * 8, 10);
      }
      // The great lens, dark until the beam is lit.
      var cx = r.x + r.w / 2;
      var cy = r.y + 62;
      var lensGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 58);
      if (s.beamLit) {
        lensGlow.addColorStop(0, 'rgba(255,250,220,0.95)');
        lensGlow.addColorStop(1, 'rgba(242,193,78,0)');
      } else {
        lensGlow.addColorStop(0, 'rgba(120,140,180,0.35)');
        lensGlow.addColorStop(1, 'rgba(120,140,180,0)');
      }
      ctx.fillStyle = lensGlow;
      ctx.fillRect(cx - 58, cy - 58, 116, 116);
      ctx.fillStyle = s.beamLit ? '#fff6cf' : '#3d4a63';
      ctx.beginPath();
      ctx.arc(cx, cy, 34, 0, 6.2832);
      ctx.fill();
      ctx.strokeStyle = p.brass;
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, 6.2832);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 34, cy);
      ctx.lineTo(cx + 34, cy);
      ctx.moveTo(cx, cy - 34);
      ctx.lineTo(cx, cy + 34);
      ctx.stroke();
    } else {
      // Shut door: planks, a round porthole, a brass knob.
      ctx.fillStyle = '#5d3d20';
      ctx.fillRect(r.x, r.y, r.w, r.h);
      ctx.strokeStyle = 'rgba(0,0,0,0.3)';
      ctx.lineWidth = 2;
      for (var k = 1; k < 3; k++) {
        ctx.beginPath();
        ctx.moveTo(r.x + (k * r.w) / 3, r.y);
        ctx.lineTo(r.x + (k * r.w) / 3, r.y + r.h);
        ctx.stroke();
      }
      ctx.fillStyle = '#1b2a4a';
      ctx.beginPath();
      ctx.arc(r.x + r.w / 2, r.y + 60, 22, 0, 6.2832);
      ctx.fill();
      ctx.strokeStyle = p.brass;
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = p.brass;
      ctx.beginPath();
      ctx.arc(r.x + r.w - 22, r.y + 150, 8, 0, 6.2832);
      ctx.fill();
      // Light leaks at the edges once the prism points the way.
      if (s.prismFitted) {
        ctx.strokeStyle = 'rgba(242,193,78,0.85)';
        ctx.lineWidth = 3;
        ctx.strokeRect(r.x + 2, r.y + 2, r.w - 4, r.h - 4);
      }
    }
  }

  function drawPrismBeam(ctx, t) {
    var s = Mira.state;
    if (!s.prismFitted || s.beamLit) return;
    // The prism throws a bright finger of coloured light at the door.
    var x0 = 250;
    var y0 = 316;
    var x1 = 640;
    var y1 = 400;
    var cols = ['rgba(242,193,78,0.55)', 'rgba(150,200,255,0.45)', 'rgba(255,170,200,0.4)'];
    for (var k = 0; k < 3; k++) {
      ctx.strokeStyle = cols[k];
      ctx.lineWidth = 7 - k * 2;
      ctx.beginPath();
      ctx.moveTo(x0, y0 + k * 5 - 5);
      ctx.lineTo(x1, y1 + k * 6 - 6);
      ctx.stroke();
    }
  }

  function drawGreatBeam(ctx, t) {
    var s = Mira.state;
    if (!s.beamLit) return;
    // The beam goes out over the sea, up and to the right.
    var grad = ctx.createLinearGradient(645, 350, 1280, 40);
    grad.addColorStop(0, 'rgba(255,246,207,0.85)');
    grad.addColorStop(1, 'rgba(255,246,207,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(620, 330);
    ctx.lineTo(1280, 30);
    ctx.lineTo(1280, 150);
    ctx.lineTo(660, 380);
    ctx.closePath();
    ctx.fill();
    // Light spilling from the open door across the floor.
    var spill = ctx.createLinearGradient(585, 540, 900, 560);
    spill.addColorStop(0, 'rgba(255,240,190,0.5)');
    spill.addColorStop(1, 'rgba(255,240,190,0)');
    ctx.fillStyle = spill;
    ctx.beginPath();
    ctx.moveTo(585, 540);
    ctx.lineTo(705, 540);
    ctx.lineTo(900, 560);
    ctx.lineTo(560, 560);
    ctx.closePath();
    ctx.fill();
  }

  Mira.render = Mira.render || {};
  Mira.render.paintScene = function (ctx, t) {
    drawRoom(ctx, t);
    drawWindowStorm(ctx, t);
    drawShelf(ctx, t);
    drawFireplace(ctx, t);
    drawTableLantern(ctx, t);
    drawSeaChest(ctx, t);
    drawDoor(ctx, t);
    drawPrismBeam(ctx, t);
    drawGreatBeam(ctx, t);
  };
})();
