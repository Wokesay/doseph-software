#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-or-later
"""Guard against hidden code (SD-154).

Fails (exit 1) when a tracked file
  - is a code or config file with a run of 150 or more spaces or tabs
    followed by a non-space character (code pushed out of sight), or
  - is a text file naming a marker of a known supply-chain loader.
Skips lockfiles, minified files, binaries and this script. Standard library
only. Run from anywhere inside the repository: tools/hidden_code_check.py
"""
import os
import re
import subprocess
import sys

CODE_EXT = {".js", ".cjs", ".mjs", ".ts", ".tsx", ".py", ".json", ".sh",
            ".yml", ".yaml", ".toml", ".cmd", ".ps1", ".bat"}
LOCKFILES = {"package-lock.json", "yarn.lock", "pnpm-lock.yaml", "Cargo.lock",
             "poetry.lock", "Pipfile.lock", "composer.lock", "uv.lock",
             "npm-shrinkwrap.json"}
MARKERS = ["ethplorer", "helloipbot", "temp_auto_push", "node api.js",
           "api.trongrid", "bsc-dataseed"]
GAP = re.compile(rb"[ \t]{150,}[^ \t\r\n]")
SELF = os.path.realpath(__file__)


def main() -> int:
    root = subprocess.check_output(
        ["git", "rev-parse", "--show-toplevel"],
        cwd=os.path.dirname(SELF), text=True).strip()
    names = subprocess.check_output(
        ["git", "ls-files", "-z"], cwd=root).split(b"\0")
    hits = 0
    for raw in filter(None, names):
        rel = os.fsdecode(raw)
        path = os.path.join(root, rel)
        base = os.path.basename(rel)
        if (os.path.realpath(path) == SELF or base in LOCKFILES
                or ".min." in base or not os.path.isfile(path)
                or os.path.islink(path)):
            continue
        with open(path, "rb") as f:
            data = f.read()
        if b"\0" in data[:8000]:
            continue
        low = data.lower()
        for m in MARKERS:
            if m.encode() in low:
                print(f"{rel}: names '{m}'")
                hits += 1
        if os.path.splitext(base)[1].lower() in CODE_EXT:
            m = GAP.search(data)
            if m:
                line = data.count(b"\n", 0, m.start()) + 1
                print(f"{rel}:{line}: code after a run of 150+ blanks")
                hits += 1
    if hits:
        print(f"hidden_code_check: {hits} hit(s)")
        return 1
    print("hidden_code_check: clean")
    return 0


if __name__ == "__main__":
    sys.exit(main())
