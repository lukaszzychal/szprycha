import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { TestProject } from 'vitest/node';

declare module 'vitest' {
  export interface ProvidedContext {
    distDir: string;
  }
}

// Builds the site into a temporary directory, so tests assert on the real
// rendered HTML and work on a fresh clone without a previous build.
export default function setup(project: TestProject): () => void {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const distDir = mkdtempSync(join(tmpdir(), 'szprycha-test-'));
  const astroCli = join(root, 'node_modules', 'astro', 'bin', 'astro.mjs');

  const cleanUp = () => rmSync(distDir, { recursive: true, force: true });

  try {
    execFileSync(process.execPath, [astroCli, 'build', '--outDir', distDir], {
      cwd: root,
      stdio: 'pipe',
      env: { ...process.env, NODE_ENV: 'production', ASTRO_TELEMETRY_DISABLED: '1' },
    });
  } catch (error) {
    cleanUp();
    throw error;
  }

  project.provide('distDir', distDir);

  return cleanUp;
}
