// Hand-in program for the NSO Nusaraya national statistics site.
//
// What it does, in order: gather the finished static site (app/) and the
// screenshots (screenshots/) into the output directory, then describe that
// exact set of files with the kit's dossier library. The dossier is a pure
// function of the copied files, so running this twice writes identical bytes
// both times — the grader depends on that.
//
// Run locally with:  MAKEFUN_OUTPUT_DIR=out node main.ts
// With the variable unset it writes to /output, the grader's directory.

import { existsSync, mkdirSync, readdirSync, copyFileSync, lstatSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The bounty's own caps, as the dossier library expects them: how much text
// the dossier may hold, how many screenshots and how big each may be, and
// the app's file-count and byte budgets.
const HANDIN_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
} as const;

// This file sits at the repository root, so its own directory is the root
// no matter which directory the caller launched Node from.
const REPO_ROOT = dirname(fileURLToPath(import.meta.url));

// The grader hands us /output; a local run may point somewhere else.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy a directory tree the slow, explicit way: walk it entry by entry and
// carry over regular files and directories only. Anything else — a symbolic
// link, a socket, a device — is left behind, because the gate refuses
// anything in app/ that is not a plain file or directory.
function copyTree(fromDir: string, toDir: string): void {
  mkdirSync(toDir, { recursive: true });
  for (const entry of readdirSync(fromDir)) {
    const from = join(fromDir, entry);
    const to = join(toDir, entry);
    const info = lstatSync(from);
    if (info.isDirectory()) {
      copyTree(from, to);
    } else if (info.isFile()) {
      copyFileSync(from, to);
    }
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });

// Without the site there is nothing to hand in: fail loudly instead of
// writing a dossier for an empty output directory.
const appDir = join(REPO_ROOT, 'app');
if (!existsSync(appDir)) {
  throw new Error(`No app/ directory found in ${REPO_ROOT}`);
}

// The whole static site, exactly as it sits in the repository.
copyTree(appDir, join(OUTPUT_DIR, 'app'));

// The screenshots, when the repository has any. (A fresh output directory
// has no screenshots folder yet, so the copy creates it.)
const shotsDir = join(REPO_ROOT, 'screenshots');
if (existsSync(shotsDir)) {
  copyTree(shotsDir, join(OUTPUT_DIR, 'screenshots'));
}

// Describe the handed-in files with the bounty's caps.
const dossier = buildDossier(OUTPUT_DIR, HANDIN_CAPS);
const dossierPath = join(OUTPUT_DIR, 'dossier.json');
writeFileSync(dossierPath, dossier);

console.log(`Handed in the NSO Nusaraya site to ${OUTPUT_DIR} (dossier.json: ${dossier.length} bytes)`);
