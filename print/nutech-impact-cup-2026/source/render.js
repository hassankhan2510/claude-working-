// Renders each standee HTML to a print PDF (30 x 72 in) and reports overflow.
// Usage: node render.js [name ...]   (default: all three)
const {chromium} = require('playwright');
const path = require('path');
const names = process.argv.slice(2).length ? process.argv.slice(2) : ['a-emerald', 'b-ivory', 'c-midnight'];
(async () => {
  const b = await chromium.launch({args: ['--allow-file-access-from-files']});
  for (const n of names) {
    const p = await b.newPage({viewport: {width: 2880, height: 6912}});
    await p.goto('file://' + path.resolve(`standee-${n}.html`));
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(500);
    const m = await p.evaluate(() => {
      const s = document.querySelector('.safe');
      const kids = [...s.children];
      const last = kids[kids.length - 1].getBoundingClientRect();
      const prev = kids[kids.length - 2].getBoundingClientRect();
      return {scroll: s.scrollHeight, client: s.clientHeight, partnersTop: Math.round(last.top), partnersBottom: Math.round(last.bottom), gapAbovePartners: Math.round(last.top - prev.bottom), wide: [...document.querySelectorAll('.safe *')].filter((e) => e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow !== 'hidden').map((e) => e.className || e.tagName).slice(0, 5)};
    });
    console.log(n, JSON.stringify(m));
    await p.pdf({path: `../standee-${n}.pdf`, width: '30in', height: '72in', printBackground: true, preferCSSPageSize: true});
    await p.close();
  }
  await b.close();
})();
