// Fails (exit 1) if newman reported any assertion failure other than the known ones.
// Usage: node scripts/check-newman-results.js newman-results/authors.json
const fs = require("fs");

// The public fake API (fakerestapi.azurewebsites.net) accepts PUT/POST but never stores
// anything, so this assertion (a GET that expects the earlier PUT to have persisted) can
// never pass. The test is kept as written; CI just does not go red because of it.
const KNOWN_FAILURES = ["The author's data is changed in GET request"];

const run = JSON.parse(fs.readFileSync(process.argv[2], "utf8")).run;
const failures = run.failures || [];
const unexpected = failures.filter((f) => !KNOWN_FAILURES.includes(f.error.test));

console.log(`assertions failed: ${failures.length} (known: ${failures.length - unexpected.length}, unexpected: ${unexpected.length})`);
for (const f of unexpected) {
  console.log(`::error::${f.source && f.source.name} - ${f.error.test || f.error.name}: ${f.error.message}`);
}
process.exit(unexpected.length ? 1 : 0);
