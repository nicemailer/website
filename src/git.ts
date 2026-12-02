import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const cache = new Map<string, string | null>();

/**
 * Latest Git commit date (ISO 8601) touching any of the given repo-relative
 * paths, falling back to file mtime if Git history is unavailable.
 */
export function lastModified(...relPaths: string[]): string | undefined {
  const existing = relPaths.filter((p) => existsSync(join(process.cwd(), p)));
  if (!existing.length) return undefined;

  const key = existing.join('\0');
  if (cache.has(key)) return cache.get(key) ?? undefined;

  let result: string | null = null;
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...existing], {
      cwd: process.cwd(),
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (out) result = out;
  } catch {
    // Git not available or outside a worktree; fall back to mtime below.
  }

  if (!result) {
    let newest = 0;
    for (const p of existing) {
      try {
        const ms = statSync(join(process.cwd(), p)).mtimeMs;
        if (ms > newest) newest = ms;
      } catch {
        // Ignore unreadable paths.
      }
    }
    if (newest > 0) result = new Date(newest).toISOString();
  }

  cache.set(key, result);
  return result ?? undefined;
}
