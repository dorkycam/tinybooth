import { beforeEach, describe, expect, it, vi } from 'vitest';

/**
 * Session temp-file cleanup. expo-file-system does not load under node, so it
 * is mocked to record which files would be deleted.
 */
const deleted: string[] = [];

vi.mock('expo-file-system/legacy', () => ({
  async deleteAsync(uri: string): Promise<void> {
    if (uri.includes('locked')) throw new Error('cannot delete');
    deleted.push(uri);
  },
}));

import { discardSessionFiles, trackSessionFiles } from '../src/lib/sessionFiles';

describe('session files', () => {
  beforeEach(async () => {
    await discardSessionFiles();
    deleted.length = 0;
  });

  it('deletes the tracked frames and strip', async () => {
    trackSessionFiles(['file:///tmp/a.jpg', 'file:///tmp/b.jpg', 'file:///cache/strip.jpg']);
    await discardSessionFiles();
    expect(deleted).toEqual(['file:///tmp/a.jpg', 'file:///tmp/b.jpg', 'file:///cache/strip.jpg']);
  });

  it('deletes each file only once', async () => {
    trackSessionFiles(['file:///tmp/a.jpg']);
    await discardSessionFiles();
    await discardSessionFiles();
    expect(deleted).toEqual(['file:///tmp/a.jpg']);
  });

  it('ignores empty and non-file URIs', async () => {
    trackSessionFiles(['', 'https://example.com/x.jpg', 'file:///tmp/a.jpg']);
    await discardSessionFiles();
    expect(deleted).toEqual(['file:///tmp/a.jpg']);
  });

  it('keeps going when one file cannot be deleted', async () => {
    trackSessionFiles(['file:///tmp/locked.jpg', 'file:///tmp/b.jpg']);
    await expect(discardSessionFiles()).resolves.toBeUndefined();
    expect(deleted).toEqual(['file:///tmp/b.jpg']);
  });
});
