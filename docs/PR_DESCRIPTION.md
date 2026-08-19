# PR: feat/human-readable-uptime → main

**Branch:** `feature/human-readable-uptime` → `main`
**Type:** Small feature (non-breaking, additive)

## What
Adds a `uptimeHuman` field to `GET /api/health`, e.g. `"1h 2m 5s"`, alongside
the existing raw `uptimeSeconds` field. Useful for glancing at staging/prod
uptime in a dashboard without doing mental math on a raw second count.

## Why
Ops/on-call folks asked for a human-readable uptime when checking `/api/health`
manually during a staging deploy. Raw seconds (`uptimeSeconds: 134502`) isn't
quickly readable.

## Changes
- `src/formatUptime.js` — new pure utility function
- `src/app.js` — wires it into the health endpoint (additive field, doesn't
  change existing `uptimeSeconds` response shape)
- `__tests__/formatUptime.test.js` — unit tests for the new utility

## How to test
```bash
npm install
npm test
npm start
curl http://localhost:3000/api/health
```

## Self-review (flagged before requesting review)
1. **No input validation.** `formatUptime` assumes a valid non-negative
   number. `process.uptime()` will always hand it one in practice, but the
   function is exported and could be called elsewhere with bad input
   (negative numbers, `NaN`, strings) with no guard.
2. **Magic numbers.** `3600` and `60` appear unnamed in the function body.
   Fine at this size, but worth naming as constants if this file grows.

## Not in scope
- Days/weeks formatting (uptime here is expected to reset on every staging
  redeploy, so hours is a reasonable ceiling for now — flagged as a
  possible follow-up, not blocking this PR).
