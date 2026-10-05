import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * The iOS project is committed, so EAS builds iOS from `ios/TinyBooth/Info.plist`
 * and never reads `expo.version` from app.json. release-please bumps all three
 * files together; this test fails if one of them drifts, which would ship an iOS
 * build whose Settings screen and store listing show the wrong version.
 */
const ROOT = join(__dirname, '..');

/** Read a repo file as UTF-8 text. */
function readRepoFile(path: string): string {
  return readFileSync(join(ROOT, path), 'utf8');
}

describe('app version sync', () => {
  const packageVersion = (JSON.parse(readRepoFile('package.json')) as { version: string })
    .version;

  it('app.json expo.version matches package.json', () => {
    const appJson = JSON.parse(readRepoFile('app.json')) as { expo: { version: string } };
    expect(appJson.expo.version).toBe(packageVersion);
  });

  it('iOS CFBundleShortVersionString matches package.json', () => {
    const plist = readRepoFile('ios/TinyBooth/Info.plist');
    const match = plist.match(
      /<key>CFBundleShortVersionString<\/key>\s*<string>([^<]+)<\/string>/,
    );
    expect(match?.[1]).toBe(packageVersion);
  });

  it('the iOS version line carries the release-please marker', () => {
    const plist = readRepoFile('ios/TinyBooth/Info.plist');
    expect(plist).toMatch(/CFBundleShortVersionString<\/key>\s*<string>[^<]+<\/string><!-- x-release-please-version -->/);
  });
});
