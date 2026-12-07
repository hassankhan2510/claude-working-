const {chromium} = require('playwright');
(async () => {
  const dir = '/tmp/claude-0/s/027790495883/scratchpad/mou';
  const b = await chromium.launch({args: ['--allow-file-access-from-files']});
  const p = await b.newPage();
  await p.goto('file://' + dir + '/' + (process.argv[3] || 'mou.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({
    path: process.argv[2], format: 'A4', printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="width:100%;font-family:sans-serif;font-size:7.5pt;color:#999;padding:0 20mm;display:flex;justify-content:space-between"><span>' + (process.argv[4] || 'Cohort Zero × EasyLife · Synergy MOU') + '</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>',
  });
  await b.close();
})();
