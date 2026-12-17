/** Create one self-contained HTML report from Playwright JSON results. */
const fs = require('node:fs');
const path = require('node:path');

const args = process.argv.slice(2);
const planFlag = args.indexOf('--plan');
let planPath;
if (planFlag !== -1) {
  planPath = args[planFlag + 1];
  if (!planPath) throw new Error('--plan needs a Markdown path.');
  args.splice(planFlag, 2);
}
const [outputArg, ...runArgs] = args;
if (!outputArg || runArgs.length === 0) {
  throw new Error('Usage: node reporting/standalone-html.cjs test-results/name.html <run-directory> [...] [--plan <plan.md>]');
}
const root = path.resolve(__dirname, '..');
const output = path.resolve(outputArg);
if (path.dirname(output) !== path.join(root, 'test-results') || path.extname(output).toLowerCase() !== '.html') {
  throw new Error('Output must be one HTML file directly inside test-results/.');
}
if (fs.existsSync(output)) throw new Error('Refusing to overwrite existing report: ' + output);

function h(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}
function redact(value) {
  return String(value ?? '')
    .replace(/\u001b\[[0-9;]*m/g, '')
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[redacted email]')
    .replace(/([?&](?:token|key|password|secret|code)=)[^\s&"']+/gi, '$1[redacted]')
    .replace(/(Bearer\s+)[A-Za-z0-9._~+/-]+/gi, '$1[redacted]');
}
function specs(suites, found = []) {
  for (const suite of suites ?? []) {
    found.push(...(suite.specs ?? []));
    specs(suite.suites, found);
  }
  return found;
}
function finalStatus(test) {
  if (!test.results?.length) return 'Not executed';
  const result = test.results.at(-1);
  if (result.status === 'passed') return 'Passed';
  if (result.status === 'failed' || result.status === 'timedOut') return 'Failed';
  if (result.status === 'skipped') return 'Skipped';
  if (result.status === 'interrupted') return 'Interrupted';
  return 'Unavailable';
}
function embeddedImage(result, runDirectory) {
  const annotation = result.annotations?.find(item => item.type === 'screenshot');
  const attachment = result.attachments?.find(item => item.contentType?.startsWith('image/') && item.path);
  const source = annotation?.description || attachment?.path;
  if (!source) return null;
  const file = path.isAbsolute(source) ? source : path.join(runDirectory, source);
  if (!fs.existsSync(file)) return null;
  const extension = path.extname(file).toLowerCase();
  const mime = extension === '.jpg' || extension === '.jpeg' ? 'image/jpeg' :
    extension === '.webp' ? 'image/webp' : 'image/png';
  return 'data:' + mime + ';base64,' + fs.readFileSync(file).toString('base64');
}

const runs = runArgs.map(argument => {
  const directory = path.resolve(argument);
  const json = JSON.parse(fs.readFileSync(path.join(directory, 'results.json'), 'utf8'));
  const records = specs(json.suites).flatMap(spec => (spec.tests ?? []).map(test => ({
    id: spec.title.match(/[A-Z]+-[A-Z]+-\d+/)?.[0] ?? spec.id ?? 'No ID',
    name: spec.title,
    project: test.projectName || 'unknown',
    status: finalStatus(test),
    source: path.relative(root, path.join(directory, 'results.json')),
    attempts: (test.results ?? []).map((result, index) => ({
      number: index + 1,
      status: result.status,
      duration: result.duration,
      errors: (result.errors ?? []).map(error => redact(error.message || error.value || error.stack || 'Unknown error')),
      screenshot: embeddedImage(result, directory),
    })),
  })));
  return { id: path.basename(directory), start: json.stats?.startTime || '', records };
});
const records = runs.flatMap(run => run.records);
const observedKeys = new Set(records.map(record => record.id + '/' + record.project));
let plannedCount = 0;
if (planPath) {
  const plan = fs.readFileSync(path.resolve(planPath), 'utf8');
  const sections = [...plan.matchAll(/^###\s+([A-Z]+-[A-Z]+-\d+)\s+[—-]\s+(.+?)([\s\S]*?)(?=^###\s+|^##\s+|$(?![\s\S]))/gm)];
  const projects = ['chromium', 'chrome', 'edge', 'firefox', 'webkit'];
  for (const section of sections) {
    const [, id, name, body] = section;
    const blocked = /Blocked for exact scripting and execution/i.test(body);
    for (const project of projects) {
      const key = id + '/' + project;
      if (observedKeys.has(key)) continue;
      records.push({ id, name: id + ' ' + name, project, status: blocked ? 'Blocked' : 'Not executed',
        source: 'Approved plan: ' + path.relative(root, path.resolve(planPath)), attempts: [] });
      observedKeys.add(key);
      plannedCount++;
    }
  }
}

const order = { Failed: 0, Interrupted: 1, Blocked: 2, Skipped: 3, Passed: 4, 'Not executed': 5, Unavailable: 6 };
records.sort((a, b) => (order[a.status] ?? 9) - (order[b.status] ?? 9) || a.id.localeCompare(b.id) || a.project.localeCompare(b.project));
const counts = {};
for (const record of records) counts[record.status] = (counts[record.status] || 0) + 1;
const screenshotCount = records.reduce((sum, record) => sum + record.attempts.filter(attempt => attempt.screenshot).length, 0);
const runRows = runs.map(run => {
  const summary = {};
  for (const record of run.records) summary[record.status] = (summary[record.status] || 0) + 1;
  const discovery = run.records.every(record => record.attempts.length === 0);
  return '<tr><td>' + h(run.id) + '</td><td>' + h(run.start) + '</td><td>' +
    (discovery ? 'Discovery only — no test attempts' : 'Executed results') + '</td><td>' + run.records.length +
    '</td><td>' + (summary.Passed || 0) + '</td><td>' + (summary.Failed || 0) + '</td></tr>';
}).join('');
const rows = records.map((record, index) => {
  const attempts = record.attempts.map(attempt => {
    const errors = attempt.errors.length ? attempt.errors.map(error => '<pre>' + h(error) + '</pre>').join('') :
      '<p>No error recorded.</p>';
    const screenshot = attempt.screenshot ? '<figure><img src="' + attempt.screenshot + '" alt="Execution screenshot for ' +
      h(record.id) + '"><figcaption>Execution screenshot embedded from this attempt.</figcaption></figure>' :
      '<p class="muted">No execution screenshot available for this attempt.</p>';
    return '<div class="attempt"><p><strong>Attempt ' + attempt.number + '</strong> · ' + h(attempt.status) +
      ' · ' + Math.round(attempt.duration ?? 0) + ' ms</p>' + errors + screenshot + '</div>';
  }).join('');
  const details = record.attempts.length ? attempts : '<p>No test attempt exists in this source. ' +
    (record.status === 'Blocked' ? 'This planned case awaits the data or rule stated in the approved plan.' :
      'The discovery record was not an execution result, or this browser was not run.') + '</p>';
  return '<tr data-status="' + h(record.status) + '" data-search="' + h((record.id + ' ' + record.name + ' ' + record.project + ' ' + record.source).toLowerCase()) + '">' +
    '<td><strong>' + h(record.id) + '</strong><br>' + h(record.name.replace(/^.*?\s+[—-]\s+/, '')) + '</td>' +
    '<td>' + h(record.project) + '</td><td><span class="tag ' + h(record.status.toLowerCase().replace(/[^a-z]+/g, '-')) + '">' + h(record.status) +
    '</span></td><td><details' + (record.status === 'Failed' ? ' open' : '') + '><summary>' +
    (record.attempts.length ? record.attempts.length + ' attempt(s)' : 'Coverage note') + '</summary>' +
    '<p class="source">Source: ' + h(record.source) + '</p>' + details + '</details></td></tr>';
}).join('');

const css = `:root{font:14px/1.45 system-ui,Arial,sans-serif;color:#172033;background:#f5f7fb}*{box-sizing:border-box}body{margin:0}header{background:#102642;color:white;padding:30px max(20px,calc((100vw - 1280px)/2))}h1{margin:0 0 8px;font-size:30px}header p{margin:0;color:#d6e3f1}main{max-width:1280px;margin:auto;padding:24px 20px 60px}h2{margin:30px 0 12px;font-size:20px}.cards{display:flex;flex-wrap:wrap;gap:12px}.card{min-width:125px;background:white;padding:14px 18px;border:1px solid #dce3ee;border-radius:10px}.card strong{display:block;font-size:25px}.card span{color:#56647a}.note{background:#fff8e7;border-left:4px solid #c88618;padding:14px 16px;margin:18px 0}.panel{background:white;border:1px solid #dce3ee;border-radius:10px;padding:18px;margin-top:20px}table{border-collapse:collapse;width:100%}th,td{border-bottom:1px solid #e2e8f0;padding:10px;vertical-align:top;text-align:left}th{background:#f0f4fa;position:sticky;top:0}td:first-child{width:29%}td:nth-child(2){width:95px}td:nth-child(3){width:110px}td:last-child{min-width:320px}.controls{display:flex;gap:10px;margin:15px 0}input,select{font:inherit;border:1px solid #b9c5d4;border-radius:7px;padding:9px;background:white}input{min-width:270px;flex:1}.tag{display:inline-block;border-radius:20px;padding:3px 9px;font-size:12px;font-weight:700;background:#e6edf4}.tag.passed{color:#166534;background:#dcfce7}.tag.failed{color:#991b1b;background:#fee2e2}.tag.blocked{color:#92400e;background:#fef3c7}.tag.not-executed{color:#475569;background:#e2e8f0}.tag.skipped{color:#5b21b6;background:#ede9fe}details{max-width:720px}summary{cursor:pointer;color:#1d4ed8;font-weight:600}.source,.muted{font-size:12px;color:#65758b}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f7f9fc;border:1px solid #dce3ee;border-radius:6px;padding:12px;font:12px/1.4 ui-monospace,SFMono-Regular,monospace}figure{margin:12px 0}figure img{display:block;max-width:100%;height:auto;border:1px solid #cbd5e1;border-radius:6px}figcaption{font-size:12px;color:#65758b;margin-top:5px}.attempt{border-top:1px solid #e2e8f0;margin-top:8px;padding-top:8px}@media(max-width:850px){.panel{overflow:auto}th{position:static}}@media print{header{background:white;color:black;padding:0}header p{color:#444}main{padding:0}.controls{display:none}.panel{border:0;padding:0}th{position:static}tr{break-inside:avoid}details{display:block}details:not([open])>*{display:block}}`;
const js = `const search=document.getElementById('search'),filter=document.getElementById('filter'),rows=[...document.querySelectorAll('#cases tbody tr')];function apply(){const q=search.value.toLowerCase().trim(),s=filter.value;let n=0;for(const row of rows){const show=(!q||row.dataset.search.includes(q))&&(!s||row.dataset.status===s);row.hidden=!show;if(show)n++}document.getElementById('shown').textContent=n}search.addEventListener('input',apply);filter.addEventListener('change',apply);apply();`;
const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>All available test results</title><style>' + css +
  '</style></head><body><header><h1>All available test results</h1><p>One self-contained report · generated ' + h(new Date().toISOString()) +
  '</p></header><main><div class="note">This report includes every case in the selected JSON sources. Records with no test attempts are labelled <strong>Not executed</strong>, even when Playwright JSON says “skipped” for discovery. Planned cases without a runnable script are labelled <strong>Blocked</strong>. No pass is inferred from discovery.</div>' +
  '<section class="cards">' + ['Passed','Failed','Skipped','Blocked','Not executed','Interrupted','Unavailable'].map(status => '<div class="card"><strong>' + (counts[status] || 0) + '</strong><span>' + h(status) + '</span></div>').join('') +
  '<div class="card"><strong>' + screenshotCount + '</strong><span>Execution screenshots</span></div></section>' +
  '<section class="panel"><h2>Source runs</h2><table><thead><tr><th>Run</th><th>Start (UTC)</th><th>Type</th><th>Cases</th><th>Passed</th><th>Failed</th></tr></thead><tbody>' + runRows +
  '</tbody></table><p class="muted">' + plannedCount + ' additional planned browser cases were added from the approved plan. Original JSON and screenshot evidence stays in the project folders.</p></section>' +
  '<section class="panel"><h2>All cases</h2><div class="controls"><input id="search" type="search" aria-label="Search cases" placeholder="Search case, browser, or source"><select id="filter" aria-label="Filter status"><option value="">All statuses</option>' +
  ['Passed','Failed','Skipped','Blocked','Not executed','Interrupted','Unavailable'].map(status => '<option>' + h(status) + '</option>').join('') +
  '</select></div><p class="muted"><span id="shown">' + records.length + '</span> of ' + records.length + ' case/browser records shown</p><table id="cases"><thead><tr><th>Test case</th><th>Browser</th><th>Status</th><th>Error details and evidence</th></tr></thead><tbody>' + rows +
  '</tbody></table></section></main><script>' + js + '</script></body></html>';

fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, html);
console.log(JSON.stringify({ output, runs: runs.length, records: records.length, counts, screenshots: screenshotCount }));
