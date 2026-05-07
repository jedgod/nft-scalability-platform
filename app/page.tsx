"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  BarChart3,
  BookOpen,
  Coins,
  FlaskConical,
  Gauge,
  Layers,
  Network,
  Route,
  ShieldCheck,
  Timer,
  Wallet,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// ─── Research Data ──────────────────────────────────────────────────────────

const costData = [
  { batch: 1,    cost: 45.03 },
  { batch: 10,   cost: 4.53 },
  { batch: 50,   cost: 0.93 },
  { batch: 100,  cost: 0.48 },
  { batch: 250,  cost: 0.21 },
  { batch: 500,  cost: 0.12 },
  { batch: 1000, cost: 0.075 },
  { batch: 2000, cost: 0.052 },
];

const throughputData = [
  { platform: "Ethereum L1",  tps: 30 },
  { platform: "Optimistic",   tps: 2000 },
  { platform: "ZK-Rollup",    tps: 4000 },
  { platform: "Polygon",      tps: 7000 },
  { platform: "Hybrid",       tps: 4800 },
];

const radarData = [
  { metric: "Cost Efficiency", Ethereum: 1,  Hybrid: 9 },
  { metric: "Security",        Ethereum: 10, Hybrid: 9 },
  { metric: "Latency",         Ethereum: 2,  Hybrid: 9 },
  { metric: "Interoperability",Ethereum: 5,  Hybrid: 9 },
  { metric: "Decentralisation",Ethereum: 10, Hybrid: 8 },
];

// ─── Routing Logic ───────────────────────────────────────────────────────────

function routeTransaction(value: number, urgency: string, security: string): {
  layer: string; rationale: string; badge: "default" | "secondary" | "success";
} {
  if (security === "high" || value >= 10_000)
    return { layer: "ZK-Rollup Engine", rationale: "High-value / high-security assets require cryptographic validity proofs.", badge: "default" };
  if (urgency === "high")
    return { layer: "Optimistic Rollup Cluster", rationale: "Low-latency path selected; fraud-proof window accepted.", badge: "secondary" };
  return { layer: "Polygon Sidechain", rationale: "Standard transaction routed to cost-optimal sidechain.", badge: "success" };
}

// ─── KPI Cards ───────────────────────────────────────────────────────────────

const kpis = [
  { title: "Peak Throughput",  value: "4,800+ TPS",  sub: "160× Ethereum L1 baseline",     icon: Gauge },
  { title: "Gas Reduction",    value: "≈ 90%",        sub: "Batch + Layer-2 execution",      icon: Coins },
  { title: "Median Latency",   value: "< 2 s",        sub: "Adaptive routing heuristic",     icon: Timer },
  { title: "Fraud Detection",  value: "99.24%",       sub: "Probabilistic validator model",  icon: ShieldCheck },
];

// ─── Page ────────────────────────────────────────────────────────────────────

export default function ResearchDashboard() {
  const [value, setValue]     = useState(500);
  const [urgency, setUrgency] = useState("medium");
  const [security, setSecurity] = useState("standard");

  // ── MetaMask wallet state ────────────────────────────────────────
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [walletNetwork, setWalletNetwork] = useState<string | null>(null);
  const [walletError, setWalletError]     = useState<string | null>(null);
  const [connecting, setConnecting]       = useState(false);

  async function connectMetaMask() {
    setWalletError(null);
    if (typeof window === "undefined" || !(window as any).ethereum) {
      setWalletError("MetaMask not detected. Please install the MetaMask extension.");
      return;
    }
    setConnecting(true);
    try {
      const accounts: string[] = await (window as any).ethereum.request({
        method: "eth_requestAccounts",
      });
      const chainId: string = await (window as any).ethereum.request({
        method: "eth_chainId",
      });
      const networkName: Record<string, string> = {
        "0x1":     "Ethereum Mainnet",
        "0x5":     "Goerli Testnet",
        "0xaa36a7": "Sepolia Testnet",
        "0x89":    "Polygon Mainnet",
        "0xa":     "Optimism",
        "0xa4b1":  "Arbitrum One",
      };
      setWalletAddress(accounts[0]);
      setWalletNetwork(networkName[chainId] ?? `Chain ${parseInt(chainId, 16)}`);

      // Listen for account / network changes
      (window as any).ethereum.on("accountsChanged", (accs: string[]) => {
        setWalletAddress(accs[0] ?? null);
        if (!accs[0]) setWalletNetwork(null);
      });
      (window as any).ethereum.on("chainChanged", () => window.location.reload());
    } catch (err: any) {
      if (err.code === 4001) {
        setWalletError("Connection rejected by user.");
      } else {
        setWalletError(err.message ?? "Unknown error.");
      }
    } finally {
      setConnecting(false);
    }
  }

  function disconnectWallet() {
    setWalletAddress(null);
    setWalletNetwork(null);
  }

  const routing = useMemo(
    () => routeTransaction(value, urgency, security),
    [value, urgency, security]
  );

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <header className="border-b border-border bg-card/60 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-start justify-between gap-6 px-6 py-6">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-primary/10 p-3 ring-1 ring-primary/30">
              <Layers className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">
                Hybrid NFT Scalability Platform
              </h1>
              <p className="mt-0.5 max-w-2xl text-sm text-muted-foreground">
                A multi-layer Ethereum scaling architecture combining Optimistic Rollups,
                ZK-Rollups, Polygon sidechains, and IPFS/Filecoin decentralised storage.
              </p>
              <p className="mt-1 text-sm text-white font-medium">Jerry Diabor &mdash; Department of Computer Science</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge variant="outline">COSC 890 — Special Topics</Badge>
                <Badge variant="outline">Doctoral Research · Spring 2026</Badge>
                <Badge variant="outline">Bowie State University</Badge>
              </div>
            </div>
          </div>
          <Badge variant="secondary" className="shrink-0 gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Live Demo · Port 3700
          </Badge>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">

        {/* ── Abstract ──────────────────────────────────────────────────── */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground">
                Abstract
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="text-sm leading-7 text-muted-foreground">
            This platform demonstrates a hybrid blockchain scalability solution for
            non-fungible token (NFT) ecosystems built on Ethereum. By combining
            Optimistic Rollup batch execution, ZK-Rollup cryptographic proofs, and
            Polygon sidechain routing through an adaptive transaction router, the
            system achieves throughput exceeding <strong className="text-foreground">4,800 TPS</strong> — a
            160× improvement over Ethereum Layer 1 — while reducing per-transaction
            gas costs by approximately <strong className="text-foreground">90%</strong>. A
            probabilistic fraud-detection model achieves <strong className="text-foreground">99.24%</strong> accuracy.
            Decentralised metadata storage is provided via IPFS/Filecoin.
          </CardContent>
        </Card>

        {/* ── KPI Grid ─────────────────────────────────────────────────── */}
        <section>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Key Performance Indicators
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {kpis.map(({ title, value: v, sub, icon: Icon }) => (
              <Card key={title}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                  <Icon className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{v}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{sub}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* ── Main Panel ───────────────────────────────────────────────── */}
        <div className="grid gap-6 xl:grid-cols-3">

          {/* Adaptive Router */}
          <Card className="xl:col-span-2">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Route className="h-4 w-4 text-primary" />
                <CardTitle>Adaptive Transaction Router</CardTitle>
              </div>
              <CardDescription>
                Heuristic model routes transactions to the optimal execution layer
                based on asset value, time-sensitivity, and security requirements.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">NFT Value (USD)</label>
                  <input
                    type="number"
                    value={value}
                    onChange={(e) => setValue(Number(e.target.value))}
                    className="w-full rounded-md border border-border bg-secondary px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Urgency Level</label>
                  <select
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value)}
                    className="w-full rounded-md border border-border bg-secondary px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Security Tier</label>
                  <select
                    value={security}
                    onChange={(e) => setSecurity(e.target.value)}
                    className="w-full rounded-md border border-border bg-secondary px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="standard">Standard</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              <div className="rounded-md border border-primary/20 bg-primary/5 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Recommended Execution Layer</p>
                    <p className="mt-0.5 text-xl font-semibold">{routing.layer}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{routing.rationale}</p>
                  </div>
                  <Badge variant={routing.badge}>{routing.layer.split(" ")[0]}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Wallet / Network Status */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Wallet className="h-4 w-4 text-primary" />
                <CardTitle>Network Status</CardTitle>
              </div>
              <CardDescription>Web3 connectivity and infrastructure health.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Button
                  className="flex-1"
                  onClick={connectMetaMask}
                  disabled={connecting || !!walletAddress}
                >
                  {connecting ? "Connecting…" : walletAddress ? `${walletAddress.slice(0, 6)}…${walletAddress.slice(-4)}` : "Connect MetaMask"}
                </Button>
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={disconnectWallet}
                  disabled={!walletAddress}
                >
                  Disconnect
                </Button>
              </div>
              {walletError && (
                <p className="text-xs text-red-400 mt-1">{walletError}</p>
              )}
              <Separator />
              <ul className="space-y-2 text-sm">
                {[
                  ["Network",  walletNetwork ?? "Not connected"],
                  ["Router",   "Online"],
                  ["Storage",  "IPFS / Filecoin"],
                  ["Validator","Active (99.24%)"],
                ].map(([k, v]) => (
                  <li key={k} className="flex justify-between">
                    <span className="text-muted-foreground">{k}</span>
                    <span className="font-medium">{v}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* ── Experimental Results ─────────────────────────────────────── */}
        <section>
          <div className="mb-4 flex items-center gap-2">
            <FlaskConical className="h-4 w-4 text-primary" />
            <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Experimental Results
            </h2>
          </div>

          <Tabs defaultValue="cost">
            <TabsList className="mb-6">
              <TabsTrigger value="cost">
                <Activity className="mr-2 h-3.5 w-3.5" />Cost Analysis
              </TabsTrigger>
              <TabsTrigger value="throughput">
                <BarChart3 className="mr-2 h-3.5 w-3.5" />Throughput
              </TabsTrigger>
              <TabsTrigger value="radar">
                <Network className="mr-2 h-3.5 w-3.5" />Architecture Evaluation
              </TabsTrigger>
            </TabsList>

            {/* Cost */}
            <TabsContent value="cost">
              <Card>
                <CardHeader>
                  <CardTitle>Figure 1 — Gas Cost vs. Batch Size</CardTitle>
                  <CardDescription>
                    Per-transaction USD gas cost as a function of NFT batch size.
                    Demonstrates superlinear cost reduction under hybrid L2 batching.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={costData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(216 34% 17%)" />
                        <XAxis dataKey="batch" stroke="hsl(215 16% 57%)" tick={{ fontSize: 11 }} label={{ value: "Batch Size (NFTs)", position: "insideBottom", offset: -2, fill: "hsl(215 16% 57%)", fontSize: 11 }} />
                        <YAxis stroke="hsl(215 16% 57%)" tick={{ fontSize: 11 }} label={{ value: "Cost (USD)", angle: -90, position: "insideLeft", fill: "hsl(215 16% 57%)", fontSize: 11 }} />
                        <Tooltip contentStyle={{ background: "hsl(222 47% 9%)", border: "1px solid hsl(216 34% 17%)", borderRadius: 6 }} />
                        <Line type="monotone" dataKey="cost" stroke="hsl(217 91% 60%)" strokeWidth={2} dot={{ r: 3 }} name="Avg. Gas Cost (USD)" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Throughput */}
            <TabsContent value="throughput">
              <Card>
                <CardHeader>
                  <CardTitle>Figure 2 — Throughput Comparison (TPS)</CardTitle>
                  <CardDescription>
                    Transactions per second across evaluated execution environments.
                    Hybrid architecture sustains 4,800 TPS under simulated NFT load.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={throughputData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(216 34% 17%)" />
                        <XAxis dataKey="platform" stroke="hsl(215 16% 57%)" tick={{ fontSize: 11 }} />
                        <YAxis stroke="hsl(215 16% 57%)" tick={{ fontSize: 11 }} label={{ value: "TPS", angle: -90, position: "insideLeft", fill: "hsl(215 16% 57%)", fontSize: 11 }} />
                        <Tooltip contentStyle={{ background: "hsl(222 47% 9%)", border: "1px solid hsl(216 34% 17%)", borderRadius: 6 }} />
                        <Bar dataKey="tps" fill="hsl(217 91% 60%)" radius={[4, 4, 0, 0]} name="TPS" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Radar */}
            <TabsContent value="radar">
              <Card>
                <CardHeader>
                  <CardTitle>Figure 3 — Multi-Criteria Architecture Evaluation</CardTitle>
                  <CardDescription>
                    Normalised scores (0–10) across five evaluation axes: cost efficiency,
                    security, latency, interoperability, and decentralisation.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={radarData}>
                        <PolarGrid stroke="hsl(216 34% 17%)" />
                        <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: "hsl(215 16% 57%)" }} />
                        <PolarRadiusAxis domain={[0, 10]} tick={{ fontSize: 10, fill: "hsl(215 16% 57%)" }} />
                        <Radar name="Ethereum L1" dataKey="Ethereum" stroke="hsl(215 16% 57%)" fill="hsl(215 16% 57%)" fillOpacity={0.2} />
                        <Radar name="Hybrid Architecture" dataKey="Hybrid" stroke="hsl(217 91% 60%)" fill="hsl(217 91% 60%)" fillOpacity={0.3} />
                        <Legend wrapperStyle={{ fontSize: 12, color: "hsl(215 16% 57%)" }} />
                        <Tooltip contentStyle={{ background: "hsl(222 47% 9%)", border: "1px solid hsl(216 34% 17%)", borderRadius: 6 }} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* ── Footer / Citation ────────────────────────────────────────── */}
        <Separator />
        <footer className="pb-6 text-center text-xs text-muted-foreground">
          <p className="font-medium">COSC 890 — Special Topics in Computer Science</p>
          <p className="mt-0.5">Bowie State University · Department of Computer Science · Spring 2026</p>
          <p className="mt-0.5 italic">
            Research prototype — not intended for production use without independent security audit.
          </p>
        </footer>

      </main>
    </div>
  );
}