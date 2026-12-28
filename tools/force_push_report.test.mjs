// SPDX-License-Identifier: AGPL-3.0-or-later
// The force push report (SD-156), run against a stub of `gh`: an old commit
// replacing one with the same message fails; a fresh commit, another
// message, a new or deleted branch pass; the workflow reads only.
//   node --test tools/force_push_report.test.mjs
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const script = join(root, "tools", "force_push_report.sh");
const NOW = Date.parse("2026-12-08T12:00:00Z") / 1000;
const zero = "0".repeat(40);
const A = "a".repeat(40);
const B = "b".repeat(40);

// api: path suffix ("<from>...<to>") -> commits [[sha, date, message]]
// total: what the API says there is, if it lists fewer
function run(api, env, total) {
  const dir = mkdtempSync(join(tmpdir(), "fpr-"));
  try {
    writeFileSync(join(dir, "api.json"), JSON.stringify(api));
    writeFileSync(
      join(dir, "gh"),
      `#!/usr/bin/env node
const api = JSON.parse(require("fs").readFileSync(${JSON.stringify(join(dir, "api.json"))}, "utf8"));
const list = api[process.argv[3].split("/").pop()];
if (!list) process.exit(1);
console.log(JSON.stringify({ total_commits: ${JSON.stringify(total ?? null)} ?? list.length, commits: list.map(([sha, date, message]) => ({ sha, commit: { committer: { date }, message } })) }));
`,
    );
    chmodSync(join(dir, "gh"), 0o755);
    const r = spawnSync("bash", [script], {
      encoding: "utf8",
      env: { PATH: `${dir}:${process.env.PATH}`, REPO: "o/r", REF: "refs/heads/x", BEFORE: A, AFTER: B, NOW: String(NOW), ...env },
    });
    return { code: r.status, out: r.stdout + r.stderr };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
const fwd = `${A}...${B}`;
const back = `${B}...${A}`;
const C = "c".repeat(40);

const old = "2026-12-08T09:00:00Z";
const fresh = "2026-12-08T11:50:00Z";

test("an old commit replacing one with the same message fails", () => {
  const r = run({ [fwd]: [[B, old, "Fix it"]], [back]: [[A, fresh, "Fix it"]] });
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /::error title=Force push with an old commit::/);
});

test("an older commit under a fresh one on top is found too", () => {
  const r = run({ [fwd]: [[B, old, "Fix it"], [C, fresh, "Tip"]], [back]: [[A, fresh, "Fix it"]] });
  assert.equal(r.code, 1, r.out);
});

test("a fresh commit, or another message, passes", () => {
  assert.equal(run({ [fwd]: [[B, fresh, "Fix it"]], [back]: [[A, old, "Fix it"]] }).code, 0);
  assert.equal(run({ [fwd]: [[B, old, "Other"]], [back]: [[A, fresh, "Fix it"]] }).code, 0);
});

test("replaced commits that cannot be read: an old new commit counts, a fresh one does not", () => {
  const r = run({ [fwd]: [[B, old, "Fix it"]] });
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /could not be read/);
  assert.equal(run({ [fwd]: [[B, fresh, "Fix it"]] }).code, 0);
});

test("a push that cannot be read exits 2, a new or a deleted branch passes", () => {
  assert.equal(run({}).code, 2);
  assert.equal(run({}, { BEFORE: zero }).code, 0);
  assert.equal(run({}, { AFTER: zero }).code, 0);
});

test("a list that is cut short is never a pass", () => {
  const r = run({ [fwd]: [[B, fresh, "Fix it"]], [back]: [[A, old, "Fix it"]] }, {}, 300);
  assert.equal(r.code, 2, r.out);
  assert.match(r.out, /not all of them checked/);
  // what was read still counts
  assert.equal(run({ [fwd]: [[B, old, "Fix it"]], [back]: [[A, fresh, "Fix it"]] }, {}, 300).code, 1);
  assert.equal(run({ [fwd]: [[B, old, "Fix it"]], [back]: [[A, fresh, "Other"]] }, {}, 300).code, 1);
});

test("a message or ref cannot add workflow commands, lines or Markdown", () => {
  const msg = "x\r::error::y %0A ::warning::z ##[add-mask]q #%[error]w `c` \u202e";
  const r = run({ [fwd]: [[B, old, msg]], [back]: [[A, fresh, msg]] }, { REF: "refs/heads/a\r::error::b" });
  assert.equal(r.code, 1, r.out);
  assert.equal(r.out.split("\n").filter((l) => l.startsWith("::")).length, 1);
  assert.doesNotMatch(r.out, /[\r\u202e%`]|#\[/);
});

test("a replaced side with a huge diff does not break the run", () => {
  const api = { [fwd]: [[B, old, "Fix it"]], [back]: [[A, fresh, "Fix it"]] };
  const big = JSON.stringify({ total_commits: 1, commits: [{ sha: A, commit: { committer: { date: fresh }, message: "Fix it" }, files: [{ patch: "x".repeat(300000) }] }] });
  const dir = mkdtempSync(join(tmpdir(), "fpr-"));
  try {
    writeFileSync(join(dir, "big.json"), big);
    writeFileSync(join(dir, "api.json"), JSON.stringify(api));
    writeFileSync(
      join(dir, "gh"),
      `#!/usr/bin/env node
const fs = require("fs");
const api = JSON.parse(fs.readFileSync(${JSON.stringify(join(dir, "api.json"))}, "utf8"));
const p = process.argv[3].split("/").pop();
if (p === ${JSON.stringify(back)}) { process.stdout.write(fs.readFileSync(${JSON.stringify(join(dir, "big.json"))}, "utf8")); process.exit(0); }
console.log(JSON.stringify({ total_commits: api[p].length, commits: api[p].map(([sha, date, message]) => ({ sha, commit: { committer: { date }, message } })) }));
`,
    );
    chmodSync(join(dir, "gh"), 0o755);
    const r = spawnSync("bash", [script], { encoding: "utf8", env: { PATH: `${dir}:${process.env.PATH}`, REPO: "o/r", REF: "refs/heads/x", BEFORE: A, AFTER: B, NOW: String(NOW) } });
    assert.equal(r.status, 1, r.stdout + r.stderr);
    assert.match(r.stdout, /::error title=/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("commit ids must be 40 hex characters", () => {
  assert.equal(run({}, { AFTER: "x$(id)" }).code, 2);
});

test("MAX_AGE and NOW must be numbers", () => {
  assert.equal(run({}, { NOW: "a[$(id)]" }).code, 2);
});

test("the workflow reads only, runs on forced pushes, and passes event data by env", () => {
  const wf = readFileSync(join(root, ".github", "workflows", "force-push.yml"), "utf8");
  assert.match(wf, /^permissions:\n {2}contents: read\n/m);
  assert.match(wf, /if: github\.event\.forced == true/);
  assert.match(wf, /^ {10}ref: \$\{\{ github\.event\.repository\.default_branch \}\}$/m, "the script of the default branch");
  assert.match(wf, /^ {10}sparse-checkout: tools\/force_push_report\.sh$/m);
  const run = wf.match(/run: (.*)/)[1];
  assert.equal(run, "tools/force_push_report.sh");
  assert.doesNotMatch(run, /\$\{\{/);
});
