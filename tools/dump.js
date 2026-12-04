// Print the course data (curriculum, sources, lessons) as JSON, for the Python tools.
// Usage: node tools/dump.js > /tmp/course.json
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dir = path.join(__dirname, '..', 'data');
const out = { curriculum: [], lessons: [], sources: {} };
const COURSE = {
  plan: (l) => out.curriculum.push(...l),
  lesson: (L) => out.lessons.push(L),
  verbs: () => {},
  set SOURCES(s) { out.sources = s; },
  get SOURCES() { return out.sources; },
};
const ctx = vm.createContext({ COURSE, window: {} });
for (const f of fs.readdirSync(dir).sort()) {
  if (!f.endsWith('.js') || f === 'verbs.js') continue;
  vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f });
}
out.lessons.sort((a, b) => a.num - b.num);
process.stdout.write(JSON.stringify(out));
