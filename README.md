# Next.js Epson ePOS Print Demo

A production-ready Next.js 14 application demonstrating receipt printing to **Epson TM** network printers using the **Epson ePOS-Print JavaScript SDK** from a cloud-hosted web app targeting local-LAN printer IPs.

## Features

- ✅ **Next.js 14 App Router** with TypeScript
- ✅ **Epson ePOS-Print SDK** integration (client-side)
- ✅ Network printer connection over LAN
- ✅ Real-time connection status monitoring
- ✅ Test receipt printing with ESC/POS commands
- ✅ Custom text receipt printing
- ✅ Clean error handling and user feedback
- ✅ Environment-based configuration
- ✅ ESLint + Prettier setup

## Prerequisites

- Node.js 18+
- npm, pnpm, or yarn
- An Epson TM series network printer (e.g., TM-T88, TM-m30, TM-T20)
- Printer configured on your local network with a static IP
- Epson ePOS-Print SDK (download from Epson)

## Installation

### 1. Clone and Install Dependencies

```bash
# Install dependencies
npm install
# or
pnpm install
# or
yarn install
```

### 2. Configure Environment Variables

```bash
# Copy the example env file
cp .env.local.example .env.local
```

Edit `.env.local` with your printer's IP address and port:

```env
NEXT_PUBLIC_EPSON_PRINTER_HOST=192.168.1.50
NEXT_PUBLIC_EPSON_PRINTER_PORT=8008
```

**Finding Your Printer's IP:**
- Check your printer's network settings via the control panel
- Print a network status sheet (usually accessible from printer menu)
- Check your router's DHCP client list
- Use Epson's printer utility software

**Default Ports:**
- Standard HTTP: `8008`
- HTTPS: `443` or `8043` (model-dependent)

### 3. Install Epson ePOS-Print SDK

**IMPORTANT:** The application requires the real Epson ePOS-Print SDK JavaScript file.

1. **Download the SDK:**
   - Visit [Epson's Developer Portal](https://download.epson-biz.com/modules/pos/index.php?page=single_soft&cid=6678)
   - Or search for "Epson ePOS SDK for JavaScript"
   - Download the ePOS-Print SDK package

2. **Extract and Copy:**
   - Extract the downloaded SDK package
   - Locate the main SDK file (e.g., `epos-print-x.x.x.js` or `epos-2.x.x.js`)
   - Copy it to: `public/epson/epos.js`

3. **Verify:**
   - The file should expose `window.epson` and `ePOSDevice` class
   - The placeholder file at `public/epson/epos.js` includes installation instructions

### 4. Run the Development Server

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Basic Printing Workflow

1. **Navigate to Print Page:**
   - Click "Go to Print Page" on the home page
   - Or navigate directly to `/print`

2. **Connect to Printer:**
   - The app attempts to auto-connect on page load
   - Or click the "Connect" button manually
   - Watch the status indicator change from "loading" → "connected"

3. **Print Test Receipt:**
   - Click "Print Test Receipt" to send a sample receipt
   - The receipt includes centered title, timestamp, and paper cut

4. **Print Custom Text:**
   - Enter custom lines in the textarea
   - Click "Print Custom Receipt"
   - Each line will be printed on the receipt

5. **Disconnect:**
   - Click "Disconnect" to close the printer connection
   - Connection is automatically closed when leaving the page

### Status Indicators

| Status | Meaning |
|--------|---------|
| ○ Idle | Not connected |
| ◐ Loading | Connecting to printer |
| ● Connected | Ready to print |
| ✕ Error | Connection failed |

## Project Structure

```
next-epos-print-demo/
├── app/
│   ├── page.tsx                    # Home page with navigation
│   ├── print/
│   │   ├── page.tsx                # Print interface page
│   │   ├── hooks/
│   │   │   └── useEpsonPrinter.ts  # Printer connection hook
│   │   └── components/
│   │       └── PrinterStatus.tsx   # Status badge component
│   ├── layout.tsx                  # Root layout
│   └── globals.css                 # Global styles
├── lib/
│   └── epson/
│       └── loadEpos.ts             # SDK dynamic loader
├── public/
│   └── epson/
│       └── epos.js                 # ⚠️ Epson SDK (replace placeholder)
├── .env.local.example              # Environment template
├── .env.local                      # Your configuration (gitignored)
├── next.config.ts                  # Next.js configuration
├── tsconfig.json                   # TypeScript configuration
└── README.md                       # This file
```

## Architecture

### Client-Side Only

The Epson ePOS-Print SDK runs **entirely in the browser**. This architecture:
- ✅ Allows cloud-hosted apps to print to local printers
- ✅ Avoids server-side printer management complexity
- ✅ Works with any cloud platform (Vercel, Netlify, AWS, etc.)
- ⚠️ Requires browser Private Network Access permission (Chrome)

### Dynamic SDK Loading

The SDK is loaded dynamically at runtime via `loadEpos()`:
- Prevents SSR issues with browser-only code
- Graceful error handling if SDK is missing
- Lazy loading improves initial page performance

### Connection Flow

```
User → Browser → ePOS SDK → Network → Printer (LAN)
```

## Private Network Access (PNA)

When accessing a **cloud-hosted app** (HTTPS origin) that connects to a **local network printer** (private IP), modern browsers implement **Private Network Access** security policies.

### Chrome/Edge Behavior

- **First connection:** Browser shows a permission prompt
- **User action required:** Accept the prompt to allow private network access
- **Permission persists:** Saved per origin and printer IP

### Requirements for PNA

1. **HTTPS origin** (for production/cloud deployments)
2. **CORS preflight** with `Access-Control-Request-Private-Network` header
3. **User gesture** or explicit permission grant

### Troubleshooting PNA

If you see connection errors:

1. **Check browser console** for PNA-related warnings
2. **Look for permission prompts** (may be hidden by popup blockers)
3. **Test from localhost first** (PNA not enforced for local origins)
4. **Enable Chrome flags** (for development):
   ```
   chrome://flags/#private-network-access-permission-prompt
   ```

### Alternative: Local Agent

For production systems with strict PNA requirements, consider:
- **QZ Tray** - Cross-platform printing agent
- **Custom WebSocket bridge** - Local service that relays print commands
- **Electron wrapper** - Desktop app embedding your web UI

## Troubleshooting

### Connection Issues

**Problem:** "Failed to connect" error

**Solutions:**
1. **Verify printer IP:**
   ```bash
   # Windows
   ping 192.168.1.50

   # macOS/Linux
   ping -c 4 192.168.1.50
   ```

2. **Check port accessibility:**
   ```bash
   telnet 192.168.1.50 8008
   # or
   nc -zv 192.168.1.50 8008
   ```

3. **Verify printer network settings:**
   - Print network configuration page from printer
   - Ensure printer is on same VLAN/subnet
   - Check firewall rules

4. **Test with Epson tools:**
   - Download Epson's official test utilities
   - Verify ePOS-Print is enabled on printer

### SDK Loading Issues

**Problem:** "Epson ePOS SDK not found on window object"

**Solutions:**
1. Ensure `public/epson/epos.js` contains the real SDK (not placeholder)
2. Check browser console for script loading errors
3. Verify file path is correct (case-sensitive on Linux)
4. Clear browser cache and reload

### Print Command Issues

**Problem:** Receipt doesn't print or cuts incorrectly

**Solutions:**
1. **Check printer model compatibility:**
   - Different models support different ESC/POS commands
   - Consult your printer's command reference

2. **Adjust commands in hook:**
   - Edit `app/print/hooks/useEpsonPrinter.ts`
   - Modify `printTest()` method commands

3. **Use Epson's layout APIs:**
   - Consider using higher-level ePOS-Print layout APIs
   - More portable across different printer models

### Network/VLAN Issues

**Problem:** Printer not reachable from browser

**Solutions:**
1. **Check network topology:**
   - Printer and client must be routable
   - Some corporate networks isolate guest/IoT VLANs

2. **Configure routing:**
   - Add static routes if printer is on different subnet
   - Configure firewall to allow browser → printer traffic

3. **Use VPN/tunnel:**
   - For remote testing, establish VPN to printer network

## Production Deployment

### Cloud Platforms

This app can be deployed to any platform supporting Next.js:

- **Vercel:** `vercel deploy` (native Next.js support)
- **Netlify:** Works with Next.js runtime
- **AWS Amplify:** Full Next.js SSR support
- **Railway/Render:** Docker or Node deployment

### HTTPS Requirement

For production with PNA:
1. **Enable HTTPS** on your hosting platform (usually automatic)
2. **Test PNA prompts** in Chrome/Edge
3. **Document for users** that permission is required on first use

### Environment Variables

Ensure platform has environment variables configured:
```env
NEXT_PUBLIC_EPSON_PRINTER_HOST=192.168.1.50
NEXT_PUBLIC_EPSON_PRINTER_PORT=8008
```

### Multi-Printer Setup

For multiple printers, consider:
1. **Printer selection UI** - Let users choose from dropdown
2. **URL parameters** - `/print?printer=checkout-1`
3. **Local storage** - Remember last-used printer

## API Reference

### `useEpsonPrinter(host, port)`

Custom React hook for managing Epson printer connections.

**Parameters:**
- `host: string` - Printer IP address
- `port: number` - Printer port (usually 8008)

**Returns:**
```typescript
{
  status: 'idle' | 'loading' | 'connected' | 'error',
  message: string,
  connect: () => Promise<void>,
  disconnect: () => void,
  printTest: () => Promise<void>,
  printCustom: (lines: string[]) => Promise<void>
}
```

### `loadEpos()`

Dynamically loads the Epson ePOS SDK script.

**Returns:** `Promise<typeof window & { epson?: any }>`

**Throws:** Error if not in browser environment or SDK fails to load

## Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Full support |
| Edge | 90+ | ✅ Full support |
| Firefox | 88+ | ⚠️ PNA not enforced |
| Safari | 14+ | ⚠️ PNA not enforced |

**Note:** Private Network Access is primarily enforced in Chromium-based browsers.

## Security Considerations

1. **Private Network Access** protects users from malicious cloud sites accessing local devices
2. **User must grant permission** explicitly for each cloud origin + printer IP combination
3. **HTTPS required** for cloud deployments (prevents MITM attacks)
4. **Input sanitization** - Custom text is sent directly to printer (avoid special characters that might break formatting)

## Advanced Usage

### Custom Receipt Formatting

Edit `app/print/hooks/useEpsonPrinter.ts` to customize receipt layout:

```typescript
// Example: Add logo, QR code, barcode
printer.addImage(context, 0, 0, width, height, printer.COLOR_1);
printer.addBarcode('123456789', printer.BARCODE_CODE39, ...);
printer.addSymbol('https://example.com', printer.SYMBOL_QRCODE_MODEL_2, ...);
```

### Device Options

The hook uses these default `createDevice` options:
```typescript
{ crypto: true, buffer: false }
```

**Crypto:** Enables encrypted communication (if printer supports it)
**Buffer:** Disables buffering for immediate printing

Modify in `useEpsonPrinter.ts` for different behavior.

### Error Handling

Wrap print operations in try-catch:

```typescript
try {
  await printTest();
  console.log('Print successful');
} catch (error) {
  console.error('Print failed:', error);
  // Show user-friendly error message
}
```

## Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Follow TypeScript and ESLint conventions
4. Test with real Epson printer
5. Submit pull request

## License

MIT License - feel free to use in commercial projects.

## Resources

- [Epson ePOS SDK Download](https://download.epson-biz.com/modules/pos/index.php?page=single_soft&cid=6678)
- [Epson Developer Portal](https://www.epson-biz.com/modules/community/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Private Network Access Spec](https://wicg.github.io/private-network-access/)

## Support

For issues specific to:
- **This demo app:** Open a GitHub issue
- **Epson SDK:** Contact Epson support or developer forums
- **Next.js:** Consult Next.js documentation
- **Private Network Access:** Check browser documentation (Chrome, Edge)

---

Built with ❤️ using Next.js 14, TypeScript, and Epson ePOS-Print SDK
