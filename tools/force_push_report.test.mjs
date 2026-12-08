// SPDX-License-Identifier: AGPL-3.0-or-later
// The force push report (SD-155), run against a stub of `gh`: an old commit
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

// commits: sha -> [committer date, message]
function run(commits, env) {
  const dir = mkdtempSync(join(tmpdir(), "fpr-"));
  try {
    writeFileSync(join(dir, "commits.json"), JSON.stringify(commits));
    writeFileSync(
      join(dir, "gh"),
      `#!/usr/bin/env node
const c = JSON.parse(require("fs").readFileSync(${JSON.stringify(join(dir, "commits.json"))}, "utf8"));
const sha = process.argv[3].split("/").pop();
if (!c[sha]) process.exit(1);
const q = process.argv[5];
console.log(q === ".commit.committer.date" ? c[sha][0] : c[sha][1].split("\\n")[0]);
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

const old = "2026-12-08T09:00:00Z";
const fresh = "2026-12-08T11:50:00Z";

test("an old commit replacing one with the same message fails", () => {
  const r = run({ [A]: [fresh, "Fix it"], [B]: [old, "Fix it"] });
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /::error title=Force push with an old commit::/);
});

test("a fresh commit, or another message, passes", () => {
  assert.equal(run({ [A]: [old, "Fix it"], [B]: [fresh, "Fix it"] }).code, 0);
  assert.equal(run({ [A]: [fresh, "Fix it"], [B]: [old, "Other"] }).code, 0);
});

test("a replaced commit that cannot be read counts as suspicious when the new one is old", () => {
  const r = run({ [B]: [old, "Fix it"] });
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /could not be read/);
});

test("a new or a deleted branch passes", () => {
  assert.equal(run({ [B]: [old, "x"] }, { BEFORE: zero }).code, 0);
  assert.equal(run({ [A]: [old, "x"] }, { AFTER: zero }).code, 0);
});

test("a message cannot add workflow commands or lines", () => {
  const r = run({ [A]: [fresh, "x\n::error::y"], [B]: [old, "x"] });
  assert.equal(r.code, 1, r.out);
  assert.equal(r.out.split("\n").filter((l) => l.startsWith("::")).length, 1);
});

test("the workflow reads only, runs on forced pushes, and passes event data by env", () => {
  const wf = readFileSync(join(root, ".github", "workflows", "force-push.yml"), "utf8");
  assert.match(wf, /^permissions:\n {2}contents: read\n/m);
  assert.match(wf, /if: github\.event\.forced == true/);
  const run = wf.match(/run: (.*)/)[1];
  assert.equal(run, "tools/force_push_report.sh");
  assert.doesNotMatch(run, /\$\{\{/);
});
