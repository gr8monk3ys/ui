---
name: verify
description: Launch and drive the ui registry and gallery and collect evidence that a change works. Use after any change to registry, components, hooks, app or public/r.
---

# Verify the ui registry

No secrets and no `.env`.

## Launch

`bun install --frozen-lockfile && bun run build`, then in the background: `bun run start --port 3112`.
Ready when it prints `Ready`. If 3112 is taken, pick another port and use it below.

## Doctor

`curl -sS -o /dev/null -w '%{http_code}' localhost:3112/r/theme.json` answers `200`.

## Drive

Run the rows of `features/README.md` that the change touches. `bun run smoke` installs from `public/r` into a
temporary app and builds it (port 4873, needs the npm registry). `bun run test:e2e` loads the home page in
Chromium (`bunx playwright install chromium` once). After editing a registry source, `bun run registry:build`.

## Evidence

The command output, plus desktop and phone screenshots for UI changes.

## Cleanup

Stop only the server you started (by its process id). `smoke` removes its temporary app itself.
