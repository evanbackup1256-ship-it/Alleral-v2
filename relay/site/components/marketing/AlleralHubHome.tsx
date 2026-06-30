"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronUp, Copy, Menu, X } from "lucide-react";
import { toast } from "sonner";
import { SITE_SNAPSHOT } from "@/lib/site-snapshot";
import manifest from "@/data/scripts_manifest.json";

const DISCORD_URL = "https://discord.gg/Gr5UQUKp7";

const GAME_ORDER = [
  "sell_lemons",
  "grow_a_garden_2",
  "kick_a_lucky_block",
  "speed_keyboard_escape",
  "build_a_ring_farm",
  "slime_rng",
  "blox_fruit",
  "survive_a_zombie_arena",
] as const;

const GAME_IMAGES: Record<string, string> = {
  sell_lemons: "SL.webp",
  grow_a_garden_2: "GaG2.webp",
  kick_a_lucky_block: "KALB.webp",
  speed_keyboard_escape: "+1SKE.webp",
  build_a_ring_farm: "BARF.webp",
  slime_rng: "SlimeRNG.webp",
  blox_fruit: "BF.webp",
  survive_a_zombie_arena: "SZA.webp",
};

const HERO_LINES = [
  "Auto-farm. Auto-collect. Auto-everything.",
  "One loadstring. Every supported game.",
  "WindUI menu with live status.",
  "Updates push from GitHub in ~60s.",
];

type ManifestScript = {
  name?: string;
  status?: string;
  version?: string;
  message?: string;
};

function statusLabel(status?: string) {
  const s = String(status || "unknown").toLowerCase();
  if (s === "working") return { text: "Working", className: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10" };
  if (s === "testing" || s === "partial") return { text: "Testing", className: "text-yellow-400 border-yellow-500/30 bg-yellow-500/10" };
  if (s === "maintenance") return { text: "Maintenance", className: "text-orange-400 border-orange-500/30 bg-orange-500/10" };
  return { text: "Broken", className: "text-red-400 border-red-500/30 bg-red-500/10" };
}

function featureCount(gameId: string) {
  const game = SITE_SNAPSHOT.games?.[gameId];
  return game?.scriptFeatures?.length ?? 0;
}

export function AlleralHubHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [changelogLimit, setChangelogLimit] = useState(2);
  const [activeGame, setActiveGame] = useState<string | null>(null);

  const loadstring =
    SITE_SNAPSHOT.loadstring ||
    'loadstring(game:HttpGet("https://raw.githubusercontent.com/evanbackup1256-ship-it/Alleral-v2/main/bootstrap.luau?t=" .. tick(), true))()';

  const games = useMemo(() => {
    const scripts = (manifest as { scripts?: Record<string, ManifestScript> }).scripts || {};
    return GAME_ORDER.map((id) => {
      const entry = SITE_SNAPSHOT.games?.[id];
      const script = scripts[id];
      return {
        id,
        name: script?.name || entry?.name || id,
        status: script?.status,
        version: script?.version,
        message: script?.message,
        description: entry?.description,
        features: entry?.scriptFeatures || [],
        image: GAME_IMAGES[id],
        featureCount: featureCount(id),
      };
    });
  }, []);

  const changelog = SITE_SNAPSHOT.changelog || [];
  const faq = SITE_SNAPSHOT.faq || [];

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((i) => (i + 1) % HERO_LINES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  const copyLoadstring = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(loadstring);
      toast.success("Script copied to clipboard");
    } catch {
      toast.error("Could not copy — select and copy manually");
    }
  }, [loadstring]);

  const active = games.find((g) => g.id === activeGame);

  return (
    <main className="min-h-screen bg-black text-white">
      <nav className="sticky top-0 z-50 border-b border-red-950/40 bg-black/70 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-2 shadow-[0_0_25px_rgba(239,68,68,0.35)]">
              <Image src="/assets/games/LH.webp" alt="Alleral" width={32} height={32} className="rounded-lg" />
            </div>
            <span className="text-xl font-bold">ALLERAL</span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#top" className="text-red-500">Home</a>
            <a href="#games" className="transition hover:text-red-500">Games</a>
            <a href="#changelog" className="transition hover:text-red-500">Changelog</a>
            <a href="#faq" className="transition hover:text-red-500">FAQ</a>
            <Link href="/platform" className="transition hover:text-red-500">Platform</Link>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-2 text-red-400 transition hover:bg-red-500/20 hover:shadow-[0_0_20px_rgba(239,68,68,0.25)] md:block"
            >
              Join Discord
            </a>
            <button type="button" className="md:hidden" onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
        {menuOpen ? (
          <div className="border-t border-red-950/40 px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm">
              <a href="#top" onClick={() => setMenuOpen(false)}>Home</a>
              <a href="#games" onClick={() => setMenuOpen(false)}>Games</a>
              <a href="#changelog" onClick={() => setMenuOpen(false)}>Changelog</a>
              <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
              <Link href="/platform" onClick={() => setMenuOpen(false)}>Platform</Link>
              <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">Join Discord</a>
            </div>
          </div>
        ) : null}
      </nav>

      <section id="top" className="mx-auto max-w-7xl px-2 py-4 sm:px-4 lg:py-8">
        <div className="overflow-hidden rounded-3xl border border-red-900/40 bg-zinc-950">
          <div className="grid grid-cols-1 lg:min-h-[75vh] lg:grid-cols-2">
            <div className="relative hidden min-h-[350px] overflow-hidden lg:block lg:order-2 lg:min-h-full">
              <div className="absolute right-10 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-red-500/20 blur-[120px]" />
              <Image src="/assets/games/bg.webp" alt="Alleral" fill className="object-cover brightness-90" priority sizes="50vw" />
              <div className="absolute inset-0 bg-red-500/5 mix-blend-screen" />
              <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-transparent to-transparent" />
            </div>
            <div className="relative order-2 flex items-center p-5 sm:p-8 lg:order-1 lg:p-12">
              <div className="relative z-10 w-full">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.4em] text-red-500">Welcome To</p>
                <h1 className="text-5xl font-black leading-none sm:text-6xl lg:text-7xl">
                  <span className="text-red-500">ALLERAL</span>
                </h1>
                <h2 className="mt-5 text-2xl font-bold lg:text-3xl">The Ultimate Roblox Script Library</h2>
                <p className="mt-5 h-8 text-zinc-400">
                  {HERO_LINES[heroIndex]}
                  <span className="animate-pulse text-red-500">|</span>
                </p>
                <div className="mt-8 w-full max-w-2xl overflow-hidden rounded-2xl border border-red-500/20 bg-black/90 shadow-[0_0_30px_rgba(239,68,68,0.08)]">
                  <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3">
                    <div className="h-3 w-3 rounded-full bg-red-500" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500" />
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                    <span className="ml-2 text-sm text-zinc-500">main.lua</span>
                  </div>
                  <div className="p-5">
                    <code className="block break-all font-mono text-sm leading-8 text-zinc-300 sm:text-base">
                      <span className="text-red-400">loadstring</span>
                      <span className="text-zinc-300">(</span>
                      <span className="text-red-300">game:HttpGet</span>
                      <span className="text-zinc-300">(</span>
                      <span className="text-emerald-300">&quot;{loadstring.match(/"(.*?)"/)?.[1] || "…"}&quot;</span>
                      <span className="text-zinc-300">))()</span>
                    </code>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={copyLoadstring}
                    className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-6 py-3 font-semibold text-red-400 transition hover:bg-red-500/20"
                  >
                    <Copy size={18} /> Copy Script
                  </button>
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-xl border border-zinc-700 px-6 py-3 font-semibold text-zinc-300 transition hover:border-red-500/40 hover:text-white"
                  >
                    Join Discord
                  </a>
                </div>
                <p className="mt-4 text-xs text-zinc-500">
                  UI: {SITE_SNAPSHOT.uiLibrary} v{SITE_SNAPSHOT.uiVersion} · Loader v{SITE_SNAPSHOT.loaderVersion}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="games" className="mx-auto max-w-7xl px-5 py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-red-500">Games</p>
        <h2 className="mt-2 text-4xl font-black">Featured Games</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {games.map((game) => {
            const badge = statusLabel(game.status);
            return (
              <article
                key={game.id}
                className="group overflow-hidden rounded-2xl border border-red-900/30 bg-zinc-950 transition hover:border-red-500/40 hover:shadow-[0_0_30px_rgba(239,68,68,0.12)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {game.image ? (
                    <Image
                      src={`/assets/games/${game.image}`}
                      alt={game.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold">{game.name}</h3>
                    <span className={`rounded-full border px-2 py-0.5 text-xs font-medium ${badge.className}`}>
                      {badge.text}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-zinc-500">
                    {game.featureCount} Features{game.version ? ` · v${game.version}` : ""}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveGame(game.id)}
                    className="mt-4 text-sm font-semibold text-red-400 transition hover:text-red-300"
                  >
                    View Details →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="changelog" className="mx-auto max-w-7xl px-5 py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-red-500">Changelog</p>
        <h2 className="mt-2 text-4xl font-black">Latest Updates</h2>
        <p className="mt-3 max-w-2xl text-zinc-400">
          Track the latest releases, improvements, fixes, and game support.
        </p>
        <div className="mt-10 space-y-6">
          {changelog.slice(0, changelogLimit).map((entry, idx) => (
            <article key={`${entry.date}-${idx}`} className="rounded-2xl border border-red-900/30 bg-zinc-950 p-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-400">
                  {entry.date}
                </span>
                <h3 className="text-xl font-bold">{entry.title}</h3>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-zinc-400">
                {(entry.items || []).map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-red-500">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        {changelogLimit < changelog.length ? (
          <button
            type="button"
            onClick={() => setChangelogLimit((n) => n + 3)}
            className="mt-8 rounded-xl border border-red-500/30 bg-red-500/10 px-6 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/20"
          >
            Load More
          </button>
        ) : null}
      </section>

      <section id="faq" className="mx-auto max-w-7xl px-5 py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-red-500">Support</p>
        <h2 className="mt-2 text-4xl font-black">FAQ</h2>
        <div className="mt-10 space-y-4">
          {faq.map((item, idx) => (
            <details
              key={idx}
              className="group rounded-2xl border border-red-900/30 bg-zinc-950 px-6 py-4 open:border-red-500/30"
            >
              <summary className="cursor-pointer list-none font-semibold marker:content-none">
                <span className="flex items-center justify-between gap-4">
                  {item.q}
                  <span className="text-red-500 transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-zinc-900">
        <div className="mx-auto max-w-7xl px-6 py-10 text-center">
          <h3 className="text-2xl font-black">
            <span className="text-red-500">ALLERAL</span>
          </h3>
          <p className="mt-3 text-zinc-500">Built for Roblox script enthusiasts.</p>
          <p className="mt-8 text-sm text-zinc-600">© {new Date().getFullYear()} Alleral</p>
        </div>
      </footer>

      <button
        type="button"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 z-50 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-red-400 backdrop-blur transition hover:bg-red-500/20 hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] ${
          showTop ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ChevronUp size={22} />
      </button>

      {active ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={() => setActiveGame(null)}>
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-red-900/40 bg-zinc-950 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold">{active.name}</h3>
                <p className="mt-2 text-sm text-zinc-400">{active.description}</p>
              </div>
              <button type="button" className="text-zinc-500 hover:text-white" onClick={() => setActiveGame(null)}>
                <X size={22} />
              </button>
            </div>
            {active.message ? <p className="mt-4 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-zinc-300">{active.message}</p> : null}
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {active.features.slice(0, 12).map((f, i) => (
                <div key={i} className="rounded-xl border border-zinc-800 bg-black/40 p-3 text-sm">
                  <p className="font-semibold text-white">{f.name}</p>
                  <p className="mt-1 text-xs text-zinc-500">{f.category}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}