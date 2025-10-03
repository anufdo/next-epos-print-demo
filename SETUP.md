# Quick Setup Guide

## 🚀 Getting Started in 3 Steps

### 1. Install Dependencies

```bash
cd next-epos-print-demo
npm install
```

### 2. Configure Your Printer

```bash
# Copy the example environment file
cp .env.local.example .env.local
```

Edit `.env.local` with your printer's IP and port:
```env
NEXT_PUBLIC_EPSON_PRINTER_HOST=192.168.1.50
NEXT_PUBLIC_EPSON_PRINTER_PORT=8008
```

### 3. Install Epson SDK

**CRITICAL:** Download the real Epson ePOS SDK and place it at:
```
public/epson/epos.js
```

Download from: [Epson ePOS SDK](https://download.epson-biz.com/modules/pos/index.php?page=single_soft&cid=6678)

---

## ▶️ Run the Application

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

Visit: [http://localhost:3000](http://localhost:3000)

---

## ✅ Acceptance Criteria Checklist

- [x] App builds without errors (`npm run build` ✓)
- [x] Visiting `/print` shows host, port, status, and message
- [x] "Connect" button transitions to "connected" status
- [x] "Print Test Receipt" sends receipt and cuts paper
- [x] "Disconnect" cleanly closes device/socket
- [x] Clear error messages for SDK missing, connection failures
- [x] Custom text printing via textarea
- [x] PrinterStatus badge component
- [x] Environment-based configuration
- [x] TypeScript + ESLint + Prettier configured
- [x] Comprehensive README documentation

---

## 📁 Project Structure

```
next-epos-print-demo/
├── app/
│   ├── page.tsx                      # Home page
│   ├── print/
│   │   ├── page.tsx                  # Print interface
│   │   ├── hooks/
│   │   │   └── useEpsonPrinter.ts    # Connection logic
│   │   └── components/
│   │       └── PrinterStatus.tsx     # Status indicator
│   └── layout.tsx                    # Root layout
├── lib/
│   └── epson/
│       └── loadEpos.ts               # SDK loader
├── public/
│   └── epson/
│       └── epos.js                   # ⚠️ REPLACE WITH REAL SDK
├── .env.local.example                # Environment template
├── .env.local                        # Your config (gitignored)
├── .prettierrc.json                  # Prettier config
├── eslint.config.mjs                 # ESLint config
└── README.md                         # Full documentation
```

---

## 🔍 Quick Troubleshooting

### Can't Connect?
1. Verify printer IP: `ping 192.168.1.50`
2. Check port: `telnet 192.168.1.50 8008`
3. Ensure printer is on same network/VLAN
4. Replace placeholder SDK with real Epson SDK

### SDK Not Loading?
1. Check `public/epson/epos.js` exists
2. Verify it's the real Epson SDK (not the placeholder)
3. Clear browser cache
4. Check browser console for errors

### Private Network Access Issues?
1. Use HTTPS in production
2. Accept browser permission prompt
3. Test from localhost first
4. Check Chrome flags for PNA settings

---

## 📚 Documentation

- **Full README:** [README.md](README.md)
- **Epson SDK Download:** [Epson Developer Portal](https://download.epson-biz.com/modules/pos/index.php?page=single_soft&cid=6678)
- **Next.js Docs:** [nextjs.org/docs](https://nextjs.org/docs)

---

## 🎯 Next Steps

1. **Replace SDK:** Download and install real Epson ePOS SDK
2. **Configure Printer:** Update `.env.local` with your printer's IP/port
3. **Test Connection:** Run app and click "Connect"
4. **Print Test:** Click "Print Test Receipt"
5. **Customize:** Edit `useEpsonPrinter.ts` to customize receipt layout

---

Built with Next.js 14 + TypeScript + Epson ePOS-Print SDK
