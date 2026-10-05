/**
 * Print pipeline for TinyBooth strips.
 *
 * Wraps `expo-print`. `printAsync` settles only once the guest finishes with
 * the print sheet (printed or dismissed), so there is no timeout: picking a
 * printer can take as long as it takes.
 */
import { Platform } from 'react-native';
import * as Print from 'expo-print';

/** Result of a `printStrip` call. */
export interface PrintResult {
  /** True when the guest dismissed the sheet without printing. */
  canceled: boolean;
}

/**
 * Print one strip.
 *
 * @param uri `file://` URI to the composed strip JPEG.
 * @returns Print result. `canceled === true` when the guest dismisses the sheet.
 * @throws When printing fails for any other reason.
 */
export async function printStrip(uri: string): Promise<PrintResult> {
  const request = await buildPrintRequest(uri);
  try {
    await Print.printAsync(request);
  } catch (error) {
    // Dismissing the sheet rejects: iOS with "Printing did not complete",
    // Android with a message containing "cancel". Treat both as a no-op.
    const message = error instanceof Error ? error.message : String(error ?? '');
    if (/cancel|did not complete/i.test(message)) {
      return { canceled: true };
    }
    throw error;
  }
  return { canceled: false };
}

/**
 * Build the expo-print request for a strip.
 *
 * iOS prints the JPEG directly from its file URI. Android's print adapter
 * streams the URI's bytes as a PDF document, so a JPEG there renders blank or
 * fails; Android instead prints an HTML page holding the image, which goes
 * through the WebView renderer and comes out as a real PDF.
 *
 * @param uri `file://` URI to the composed strip JPEG.
 */
async function buildPrintRequest(uri: string): Promise<Print.PrintOptions> {
  if (Platform.OS !== 'android') return { uri };
  const FileSystem = await import('expo-file-system/legacy');
  const base64 = await FileSystem.readAsStringAsync(uri, {
    encoding: FileSystem.EncodingType.Base64,
  });
  return {
    html: `<!doctype html><html><head><style>
@page { margin: 0; }
html, body { margin: 0; padding: 0; height: 100%; }
img { display: block; width: 100%; height: 100%; object-fit: contain; }
</style></head><body><img src="data:image/jpeg;base64,${base64}" /></body></html>`,
  };
}
