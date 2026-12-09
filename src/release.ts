import { REPO } from './i18n';

export interface Release {
  /** "0.1.0", or null when the latest release could not be read. */
  version: string | null;
  /** The Apple Silicon disk image of the latest release, or its page as a fallback. */
  url: string;
  /** The Intel disk image, or null when the release has none. */
  intelUrl: string | null;
}

const FALLBACK: Release = { version: null, url: `${REPO}/releases/latest`, intelUrl: null };

let cached: Promise<Release> | undefined;

/**
 * The latest release of the app, read once per build from the GitHub API.
 *
 * Each release has one disk image per architecture, named after its version
 * (`NiceMailer-0.4.0-AppleSilicon.dmg` and `NiceMailer-0.4.0-Intel.dmg`, see
 * `scripts/make-release.sh` in the app repository; up to 0.3.5, a single
 * `NiceMailer-0.3.5.dmg` for Apple Silicon), so no fixed URL points at them:
 * the build looks them up. The main button takes the Apple Silicon one. The site is rebuilt after each release (the
 * workflow runs on `release` events and every day). The request is made by
 * the build machine, never by visitors' browsers. If it fails (no network,
 * private repository, rate limit), the button points at the page of the
 * latest release, which always works.
 */
export function latestRelease(): Promise<Release> {
  // TypeScript note: `??=` assigns only when `cached` is still undefined, so
  // every page of one build shares the same request.
  cached ??= (async () => {
    try {
      const api = REPO.replace('https://github.com/', 'https://api.github.com/repos/');
      const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
      if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
      const res = await fetch(`${api}/releases/latest`, { headers, signal: AbortSignal.timeout(5000) });
      if (!res.ok) return FALLBACK;
      const data = (await res.json()) as {
        tag_name?: string;
        assets?: { name: string; browser_download_url: string }[];
      };
      const dmgs = data.assets?.filter((a) => a.name.endsWith('.dmg')) ?? [];
      const intel = dmgs.find((a) => a.name.endsWith('-Intel.dmg'));
      const apple =
        dmgs.find((a) => a.name.endsWith('-AppleSilicon.dmg')) ?? dmgs.find((a) => a !== intel);
      return {
        version: data.tag_name?.replace(/^v/, '') ?? null,
        url: apple?.browser_download_url ?? FALLBACK.url,
        intelUrl: intel?.browser_download_url ?? null,
      };
    } catch {
      return FALLBACK;
    }
  })();
  return cached;
}
