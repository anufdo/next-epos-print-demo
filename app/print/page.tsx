"use client";

import { useEffect, useMemo, useState } from "react";
import { useEpsonPrinter } from "./hooks/useEpsonPrinter";
import { PrinterStatus } from "./components/PrinterStatus";

export default function PrintPage() {
  const host = process.env.NEXT_PUBLIC_EPSON_PRINTER_HOST ?? "192.168.1.50";
  const port = Number(process.env.NEXT_PUBLIC_EPSON_PRINTER_PORT ?? "8008");
  const { status, message, connect, disconnect, printTest, printCustom } = useEpsonPrinter(
    host,
    port
  );

  const [customText, setCustomText] = useState("");
  const cryptoEnabled = true;
  const bufferEnabled = false;

  const canPrint = useMemo(() => status === "connected", [status]);

  useEffect(() => {
    // Optional: auto-connect on load
    connect().catch(console.error);
  }, [connect]);

  const handlePrintCustom = async () => {
    if (!customText.trim()) {
      alert("Please enter some text to print");
      return;
    }

    const lines = customText.split("\n").filter((line) => line.trim());
    try {
      await printCustom(lines);
      alert("Custom receipt printed successfully!");
    } catch (e: any) {
      alert(String(e?.message ?? e));
    }
  };

  return (
    <main className="p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Epson ePOS Print Demo</h1>
        <p className="text-gray-600">
          Network printing with Epson TM printers using ePOS-Print SDK
        </p>
      </div>

      <div className="mb-6 p-4 border rounded-lg bg-gray-50">
        <div className="grid grid-cols-2 gap-4 mb-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Printer Host</label>
            <div className="text-sm font-mono bg-white px-3 py-2 rounded border">{host}</div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Port</label>
            <div className="text-sm font-mono bg-white px-3 py-2 rounded border">{port}</div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <PrinterStatus status={status} />
          </div>
        </div>

        {message && (
          <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded text-sm text-blue-800">
            {message}
          </div>
        )}
      </div>

      <div className="mb-6 p-4 border rounded-lg">
        <h2 className="text-lg font-semibold mb-3">Connection Controls</h2>
        <div className="flex gap-3">
          <button
            onClick={() => connect().catch(console.error)}
            disabled={status === "loading" || status === "connected"}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            Connect
          </button>
          <button
            onClick={() => disconnect()}
            disabled={status === "idle"}
            className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            Disconnect
          </button>
        </div>

        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded text-sm text-yellow-800">
          <strong>Device Options:</strong> Crypto: {cryptoEnabled ? "✓" : "✗"}, Buffer:{" "}
          {bufferEnabled ? "✓" : "✗"}
        </div>
      </div>

      <div className="mb-6 p-4 border rounded-lg">
        <h2 className="text-lg font-semibold mb-3">Quick Print</h2>
        <button
          onClick={() => printTest().catch((e) => alert(String(e?.message ?? e)))}
          disabled={!canPrint}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          Print Test Receipt
        </button>
      </div>

      <div className="mb-6 p-4 border rounded-lg">
        <h2 className="text-lg font-semibold mb-3">Custom Print</h2>
        <textarea
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          placeholder="Enter custom text (one line per receipt line)..."
          className="w-full p-3 border rounded font-mono text-sm mb-3 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={!canPrint}
        />
        <button
          onClick={handlePrintCustom}
          disabled={!canPrint}
          className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          Print Custom Receipt
        </button>
      </div>

      <div className="p-4 bg-blue-50 border border-blue-200 rounded">
        <h3 className="font-semibold mb-2 text-blue-900">Troubleshooting Tips</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>
            • Can&apos;t connect? Check network/VLAN rules, printer IP/port, and browser&apos;s
            Private Network Access prompts
          </li>
          <li>• Ensure the printer is on the same network or accessible via routing</li>
          <li>• For cloud-hosted apps, browsers may require HTTPS for Private Network Access</li>
          <li>• Check that the Epson SDK file exists at <code>/public/epson/epos.js</code></li>
          <li>• Some models may require different port numbers or firmware settings</li>
        </ul>
      </div>
    </main>
  );
}
