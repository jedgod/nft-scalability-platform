# Hybrid NFT Scalability Platform

**COSC 890 — Special Topics in Computer Science**  
Doctoral Research · Spring 2026 · Bowie State University  
Jerry Diabor — Department of Computer Science

A multi-layer Ethereum scaling architecture combining Optimistic Rollups, ZK-Rollups, Polygon sidechains, and IPFS/Filecoin decentralised storage. Built as a live interactive research dashboard demonstrating hybrid transaction routing, cost analysis, and throughput benchmarking.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript 6 |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Web3 | ethers.js + MetaMask (EIP-1193) |
| Charts | Recharts 3 |
| Icons | Lucide React |

---

## Usage

### Prerequisites

- Node.js 18 or later
- npm 9 or later
- MetaMask browser extension (optional — for wallet connection)

### Install dependencies

```bash
npm install
```

### Run development server (port 3700)

```bash
npm run dev
```

Open [http://localhost:3700](http://localhost:3700) in your browser.

### Build for production

```bash
npm run build
npm start
```

### Features

- **Adaptive Transaction Router** — enter NFT value, urgency, and security tier to receive a recommended scaling layer (ZK-Rollup, Optimistic Rollup, or Polygon Sidechain) with rationale
- **MetaMask Wallet Integration** — connect and disconnect your Web3 wallet; live network name detection
- **KPI Dashboard** — real-time display of Hybrid TPS (4,800+), gas reduction (~90%), latency (<2 s), and fraud detection accuracy (99.24%)
- **Experimental Results** — three interactive charts:
  - Figure 1: Transaction cost vs. batch size (LineChart)
  - Figure 2: TPS comparison across platforms (BarChart)
  - Figure 3: Multi-criteria architecture evaluation (RadarChart)

---

## Project Structure

```
app/
  page.tsx          # Main research dashboard (root route)
  layout.tsx        # Root layout with metadata
  globals.css       # Tailwind v4 global styles and CSS variables
components/
  ui/               # shadcn/ui components (card, badge, button, tabs, separator)
  layout/           # Sidebar layout component
  nft/              # Transaction router component
  wallet/           # Wallet connect component
lib/
  utils.ts          # cn() utility (clsx + tailwind-merge)
  calculations.ts   # Research calculation helpers
public/             # Static research figures (PNG)
```

---

## License

Copyright © 2026 Jerry Diabor, Bowie State University.

This project is submitted in partial fulfillment of the requirements for **COSC 890 — Special Topics in Computer Science** (Doctoral Program, Spring 2026). All rights reserved.

Redistribution or use of this code, in source or binary form, for commercial purposes is prohibited without prior written permission from the author. Use for academic reference and non-commercial research is permitted with attribution.

> **Disclaimer:** This platform is a research prototype for academic demonstration purposes only. It does not constitute financial, investment, or legal advice. All performance figures are derived from controlled experimental conditions.

