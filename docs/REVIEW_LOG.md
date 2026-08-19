# Review Log — feature/human-readable-uptime

## Reviewer: (self-review, role-playing as a teammate) — CHANGES REQUESTED

**Comment 1 (non-trivial, blocking):**
> `formatUptime` will silently produce garbage on bad input instead of
> failing loudly. If `process.uptime()` ever returns something unexpected
> (it won't, but this function is exported and generic), `formatUptime(-5)`
> currently returns `"-1h -1m -5s"`-style nonsense instead of throwing.
> Since this is user-facing (ops staring at `/api/health` during an
> incident), I'd rather see it throw a clear error on invalid input than
> print something confusing at 3am. Please add a guard.

**Comment 2 (non-blocking, nitpick):**
> Consider naming `3600`/`60` as `SECONDS_PER_HOUR` / `SECONDS_PER_MINUTE`
> for readability. Not blocking, your call.

---

## Author response

Addressed Comment 1 (non-trivial) — added a guard clause that throws a
`TypeError` on non-finite or negative input, plus a test for it. This is the
kind of thing that's easy to miss when you're the one who "obviously" only
ever calls this with `process.uptime()`, which is exactly why a second set
of eyes on the diff matters — reviewer challenged an assumption the author
didn't think to question.

Left Comment 2 as-is per reviewer's own "not blocking" — noted as a
possible future cleanup, not addressed in this PR to keep the diff focused.

**Follow-up commit:** `fix: guard formatUptime against invalid input per review`

## Resolution
Reviewer re-reviewed the follow-up commit, confirmed the guard clause and
new test cover the concern, and approved. PR merged via **squash merge**.
