/**
 * Temp-file bookkeeping for capture sessions.
 *
 * Every session writes its camera frames and the composed strip to temporary
 * storage. A booth running all night would otherwise pile those up, so the
 * capture session records each session's files here and deletes the previous
 * session's files when the next one starts. Deleting at the next start (rather
 * than on Done or idle reset) guarantees no save, share, or print from the
 * previous Preview is still reading them.
 *
 * Files from a session the app was killed during are not tracked across
 * launches; the OS clears its temp and cache directories on its own.
 */

interface FileSystemModule {
  deleteAsync(fileUri: string, options?: { idempotent?: boolean }): Promise<void>;
}

let pending: string[] = [];

/**
 * Remember files written by the current session so the next session can
 * delete them.
 *
 * @param uris `file://` URIs of the frames and the composed strip.
 */
export function trackSessionFiles(uris: readonly string[]): void {
  pending.push(...uris.filter((uri) => uri.startsWith('file://')));
}

/**
 * Delete every tracked file from earlier sessions. Best-effort: a file that is
 * already gone or cannot be removed is skipped.
 */
export async function discardSessionFiles(): Promise<void> {
  if (pending.length === 0) return;
  const uris = pending;
  pending = [];
  let fs: FileSystemModule;
  try {
    fs = (await import('expo-file-system/legacy')) as unknown as FileSystemModule;
  } catch {
    return;
  }
  await Promise.all(
    uris.map((uri) => fs.deleteAsync(uri, { idempotent: true }).catch(() => undefined)),
  );
}
