// canvas.js — the shared drawing helpers every painter uses: the two
// typefaces, a rounded-rectangle path, and a word-wrapper. No state of
// its own, so the scene, character and HUD painters all draw alike.
(function () {
  var Mira = window.Mira || (window.Mira = {});

  var SERIF = 'Georgia, "Times New Roman", serif';
  var SANS = 'Verdana, Geneva, sans-serif';

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
  }

  function wrapText(ctx, text, maxWidth) {
    var words = text.split(' ');
    var lines = [];
    var line = '';
    for (var k = 0; k < words.length; k++) {
      var test = line === '' ? words[k] : line + ' ' + words[k];
      if (ctx.measureText(test).width > maxWidth && line !== '') {
        lines.push(line);
        line = words[k];
      } else {
        line = test;
      }
    }
    if (line !== '') lines.push(line);
    return lines;
  }

  Mira.canvas = {
    SERIF: SERIF,
    SANS: SANS,
    roundRectPath: roundRectPath,
    wrapText: wrapText,
  };
})();
