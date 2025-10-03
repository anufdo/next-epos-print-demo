/**
 * Client-only loader for the Epson ePOS-Print JS SDK (UMD).
 * Dynamically loads the SDK script from public/epson/epos.js
 */

export async function loadEpos(): Promise<typeof window & { epson?: any }> {
  if (typeof window === "undefined") {
    throw new Error("loadEpos must be called in the browser");
  }

  // Check if already loaded
  if ((window as any).epson) {
    return window as any;
  }

  // Load the SDK script dynamically
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "/epson/epos.js"; // served from public/epson/epos.js
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Epson ePOS SDK script"));
    document.head.appendChild(script);
  });

  return window as any;
}
