// The Instagram reel of this site. Made with tools/reel/render.mjs
export default {
  url: 'index.html?film', hook: 'I could not be there\nto light the candles', hookTop: 26, bg: '#1c1220', split: .66, ready: w => !!w.site,
  music: { root: 60, scale: 'major', chords: [0, 4, 5, 3], bpm: 82, lead: 'box', seed: 25, pad: .6 }, siteSound: .7,
  async play(r) {
    const s = r.win.site; s.again(25);
    r.code('cake.js', `// one for every year of you\nfor (let year = 1; year <= 25; year++) {\n  const candle = cake.add(year);\n  candle.light();\n}`, 3.4); await r.wait(1); s.lightAll(3.4); await r.wait(2); r.hideHook(); await r.wait(1.4);
    for (const i of r.short ? [0, 3, 4] : [0, 1, 2, 3, 4]) { s.year(i); if (i === 3) r.code('wish.js', `you.closeEyes();\nyou.wish();\nair.blow(candles);`, 1.8); await r.wait(r.short ? 2.5 : 2.9); }
    await r.wait(.4); r.mark('finale'); s.blow(); r.full(1.6); await r.wait(r.short ? 6.4 : 8.2);
    await r.note('Noor,', 'I saved you the corner piece.<br>Come home soon.', 'Yours, Sam', r.short ? 2.8 : 3.8, 74); await r.fade(.5);
  }
};
