const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const manifestPath = path.join(root, 'package.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const additions = { 'sync:test-commands': 'node scripts/sync-test-commands.cjs' };

// Remove only entries owned by this generator, including its former convention.
function isManaged(name, command) {
  if (['test:sync', 'sync:test-commands'].includes(name)) {
    return command === 'node scripts/sync-test-commands.cjs';
  }
  const old = command.match(/^node scripts\/playwright-command\.cjs (run|report) ([a-z0-9-]+)(?: --feature=([a-z0-9/-]+))?(?: --(headed|debug))?$/);
  if (old) {
    const [, action, project, feature, mode] = old;
    return name === `test:${project}${feature ? `:${feature.replace(/\//g, ':')}` : ''}${action === 'report' ? ':report' : mode ? `:${mode}` : ''}`;
  }
  const current = command.match(/^node scripts\/playwright-command\.cjs ([a-z0-9-]+) ([a-z0-9/-]+)$/);
  return Boolean(current && name === `test:${current[1]}-${current[2].replace(/\//g, '-')}`);
}

function findTests(directory, relative = '') {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const name = relative ? `${relative}/${entry.name}` : entry.name;
    if (entry.isDirectory()) return findTests(path.join(directory, entry.name), name);
    return entry.isFile() && name.endsWith('.spec.ts') ? [name.slice(0, -'.spec.ts'.length)] : [];
  }).sort();
}

for (const entry of fs.readdirSync(path.join(root, 'projects'), { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
  if (!entry.isDirectory() || !fs.existsSync(path.join(root, 'projects', entry.name, 'playwright.config.ts'))) continue;
  const project = entry.name;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project)) throw new Error('Project names must use lowercase kebab-case.');
  for (const feature of findTests(path.join(root, 'projects', project, 'tests'))) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*$/.test(feature)) throw new Error('Feature paths must use lowercase kebab-case.');
    const name = `test:${project}-${feature.replace(/\//g, '-')}`;
    if (Object.hasOwn(additions, name)) throw new Error(`Duplicate generated command: ${name}`);
    additions[name] = `node scripts/playwright-command.cjs ${project} ${feature}`;
  }
}

const scripts = Object.fromEntries(Object.entries(manifest.scripts || {}).filter(([name, command]) => !isManaged(name, command)));
for (const [name, command] of Object.entries(additions)) {
  if (Object.hasOwn(scripts, name) && scripts[name] !== command) {
    throw new Error(`Existing command conflicts with generated command: ${name}. Resolve explicitly; no commands were overwritten.`);
  }
}
const next = JSON.stringify({ ...manifest, scripts: { ...scripts, ...additions } }, null, 2) + '\n';
if (next !== fs.readFileSync(manifestPath, 'utf8')) fs.writeFileSync(manifestPath, next);
console.log(`Synchronized ${Object.keys(additions).length - 1} per-script test commands; unrelated entries preserved.`);
