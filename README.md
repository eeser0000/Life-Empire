# LIFE: EMPIRE

The static build lives in `LifeEmpire/`. It supports local saves and the single-player simulation.

## Online mode

Run `node server.mjs` with Node.js 22.16 or newer. The same service serves the game and the `/api/` routes. Set `PORT` as required by the host. For a deployed service set `NODE_ENV=production`, set `PUBLIC_ORIGIN` to the exact public HTTPS origin, and set `GAME_DATABASE` to an absolute path on persistent storage (for example, `/var/data/life/world.db`). Keep the game and API on the same origin.

The SQLite database stores registered players, save revisions, contacts, posts and private messages. Run a single service instance sharing that persistent volume. Use SQLite's backup facilities for live backups. Static-only deployments automatically show the online features as unavailable. Player standings are based on player-submitted cloud saves.

## Founder and paid catalog

Set `FOUNDER_HANDLE` and `FOUNDER_PASSWORD` as private service environment variables. The handle is reserved when configured. Startup provisions the account once, or verifies that the password matches the existing account, before assigning founder access. Founder access is kept off the ranked leaderboards. Never commit the password.

Real-money packs and the 6.80 TRY per-city price are catalog entries. A payment provider and verified server-side entitlements have not been configured. In-game gem packs that spend earned gems and verified founder entitlements work independently of a payment provider.
