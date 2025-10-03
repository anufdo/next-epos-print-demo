"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadEpos } from "@/lib/epson/loadEpos";

type Status = "idle" | "loading" | "connected" | "error";

export function useEpsonPrinter(host: string, port: number) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");
  const devRef = useRef<any>(null);
  const printerRef = useRef<any>(null);

  const connect = useCallback(async () => {
    setStatus("loading");
    setMessage("Loading ePOS SDK…");
    try {
      const w = await loadEpos();
      if (!w.epson?.ePOSDevice) {
        throw new Error("Epson ePOS SDK not found on window object");
      }

      const ePosDev = new w.epson.ePOSDevice();
      devRef.current = ePosDev;

      setMessage(`Connecting to ${host}:${port}…`);

      // Connect to printer over LAN
      ePosDev.connect(host, port, (result: string) => {
        if (result === "OK" || result === "SSL_CONNECT_OK") {
          setMessage("Connected to printer device. Creating printer…");
          ePosDev.createDevice(
            "local_printer",
            ePosDev.DEVICE_TYPE_PRINTER,
            { crypto: true, buffer: false },
            (device: any, code: string) => {
              if (code === "OK") {
                printerRef.current = device;
                setStatus("connected");
                setMessage("Printer ready");
              } else {
                setStatus("error");
                setMessage("Failed to create printer device: " + code);
              }
            }
          );
        } else {
          setStatus("error");
          setMessage("Failed to connect: " + result);
        }
      });
    } catch (err: any) {
      setStatus("error");
      setMessage(err?.message ?? String(err));
    }
  }, [host, port]);

  const disconnect = useCallback(() => {
    try {
      printerRef.current?.close?.();
      devRef.current?.disconnect?.();
    } catch (e) {
      console.error("Error during disconnect:", e);
    }
    printerRef.current = null;
    devRef.current = null;
    setStatus("idle");
    setMessage("Disconnected");
  }, []);

  const printTest = useCallback(async () => {
    const printer = printerRef.current;
    if (!printer) {
      throw new Error("Printer not connected");
    }

    return new Promise<void>((resolve, reject) => {
      try {
        // Build a simple receipt
        printer.addTextAlign(printer.ALIGN_CENTER);
        printer.addTextSize(2, 2);
        printer.addText("Triton POS\n");
        printer.addTextSize(1, 1);
        printer.addText("━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
        printer.addText("Test Receipt\n");
        printer.addText("Hello from Next.js 14\n");
        printer.addText("\n");
        printer.addText(`Date: ${new Date().toLocaleString()}\n`);
        printer.addText("━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
        printer.addText("\n");
        printer.addText("Thank you!\n");
        printer.addText("\n\n");
        printer.addCut(printer.CUT_FEED);

        printer.send((res: any) => {
          // Optional: parse status codes if your SDK variant supports it
          if (res && res.success === false) {
            reject(new Error("Print failed"));
          } else {
            resolve();
          }
        });
      } catch (e) {
        reject(e);
      }
    });
  }, []);

  const printCustom = useCallback(
    async (lines: string[]) => {
      const printer = printerRef.current;
      if (!printer) {
        throw new Error("Printer not connected");
      }

      return new Promise<void>((resolve, reject) => {
        try {
          printer.addTextAlign(printer.ALIGN_CENTER);
          printer.addTextSize(2, 2);
          printer.addText("Custom Print\n");
          printer.addTextSize(1, 1);
          printer.addText("━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

          lines.forEach((line) => {
            printer.addText(line + "\n");
          });

          printer.addText("━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
          printer.addText("\n\n");
          printer.addCut(printer.CUT_FEED);

          printer.send((res: any) => {
            if (res && res.success === false) {
              reject(new Error("Print failed"));
            } else {
              resolve();
            }
          });
        } catch (e) {
          reject(e);
        }
      });
    },
    []
  );

  useEffect(() => {
    return () => {
      // Cleanup on unmount
      try {
        printerRef.current?.close?.();
        devRef.current?.disconnect?.();
      } catch (e) {
        console.error("Error during cleanup:", e);
      }
    };
  }, []);

  return { status, message, connect, disconnect, printTest, printCustom };
}
