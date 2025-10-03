import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold mb-4 text-gray-900">
            Next.js Epson ePOS Print Demo
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Production-ready example for printing receipts to Epson TM network printers using the
            ePOS-Print JavaScript SDK.
          </p>

          <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h2 className="text-xl font-semibold mb-2 text-blue-900">Features</h2>
            <ul className="space-y-2 text-blue-800">
              <li>✓ Next.js 14 App Router + TypeScript</li>
              <li>✓ Epson ePOS-Print JS SDK integration</li>
              <li>✓ Network printer connection (LAN)</li>
              <li>✓ Real-time connection status</li>
              <li>✓ Test receipt printing</li>
              <li>✓ Custom text printing</li>
              <li>✓ Client-side printer control</li>
            </ul>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-3 text-gray-900">Quick Start</h2>
            <ol className="space-y-2 text-gray-700 list-decimal list-inside">
              <li>Configure your printer IP and port in <code className="bg-gray-100 px-2 py-1 rounded">.env.local</code></li>
              <li>Place the Epson ePOS SDK file at <code className="bg-gray-100 px-2 py-1 rounded">public/epson/epos.js</code></li>
              <li>Ensure your printer is on the same network</li>
              <li>Navigate to the print page and connect</li>
            </ol>
          </div>

          <Link
            href="/print"
            className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md"
          >
            Go to Print Page →
          </Link>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Built with Next.js 14, TypeScript, and Epson ePOS-Print SDK
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
