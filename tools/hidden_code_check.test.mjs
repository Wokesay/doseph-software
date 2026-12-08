// SPDX-License-Identifier: AGPL-3.0-or-later
// The guard against hidden code (SD-154): a clean tree passes, a code file
// with a long run of blanks before code fails, and so does a text file that
// names a marker of a known loader. Each case runs in a throwaway repository.
//   node --test tools/hidden_code_check.test.mjs
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./hidden_code_check.py", import.meta.url));

function run(files) {
  const dir = mkdtempSync(join(tmpdir(), "hcc-"));
  try {
    mkdirSync(join(dir, "tools"));
    copyFileSync(script, join(dir, "tools", "hidden_code_check.py"));
    execFileSync("git", ["init", "-q"], { cwd: dir });
    for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
    execFileSync("git", ["add", "-A"], { cwd: dir });
    const r = spawnSync("python3", ["-I", join(dir, "tools", "hidden_code_check.py")], {
      cwd: dir,
      encoding: "utf8",
    });
    return { code: r.status, out: r.stdout };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("clean files pass; 149 blanks are fine", () => {
  const r = run({ "a.js": "let a = 1;\n", "b.py": `x = 1${" ".repeat(149)}# note\n` });
  assert.equal(r.code, 0, r.out);
});

test("code after 150 blanks or tabs fails", () => {
  assert.equal(run({ "a.js": `let a = 1;${" ".repeat(150)}evil();\n` }).code, 1);
  assert.equal(run({ "a.json": `{}${"\t".repeat(150)}x\n` }).code, 1);
});

test("a long run in a non-code file, or trailing blanks, passes", () => {
  assert.equal(run({ "a.md": `x${" ".repeat(300)}y\n` }).code, 0);
  assert.equal(run({ "a.js": `x;${" ".repeat(300)}\n` }).code, 0);
});

test("a loader marker fails in any text file, any case", () => {
  assert.equal(run({ "n.txt": `see ${"Eth"}${"plorer"}\n` }).code, 1);
  assert.equal(run({ "n.md": `${"temp_auto"}${"_push"}\n` }).code, 1);
});

test("binary files are skipped", () => {
  assert.equal(run({ "b.bin": `\0${"helloip"}${"bot"}` }).code, 0);
});
