# Alleral v2

Alleral is a Roblox script hub — rebranded from LuxyHub with the full loader, WindUI library, game scripts, relay API, and marketing site in one repo.

## What's included

| Path | Purpose |
|------|---------|
| `loader.luau` / `bootstrap.luau` | Main entrypoints — auto-routes to the right game script |
| `hub/` | Core runtime + **WindUI** library (`hub/ui/windui/`, `alleral_ui.luau`, `core_hub_ui.luau`) |
| `games/` | Per-game Luau scripts (Sell Lemons, Grow A Garden 2, Kick A Lucky Block, …) |
| `cfg/` | Site copy, manifests, versions |
| `relay/` | Railway API + Next.js site |
| `backend/` | Python telemetry/sync services |

## Quick start

```bash
cd relay/site && npm install && npm run dev
```

Copy the loadstring from the homepage or use:

```lua
loadstring(game:HttpGet("https://raw.githubusercontent.com/evanbackup1256-ship-it/Alleral-v2/main/bootstrap.luau?t=" .. tick(), true))()
```

## Deploy

- **GitHub Pages** — `.github/workflows/deploy-site.yml`
- **Railway** — root `Dockerfile` + `railway.toml`