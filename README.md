# Study Sprint Feature Demo — Session 7+8 Combined Task

Small Express service used to demonstrate a full branch → review → CI → staging
deploy → production gate workflow.

## Branching strategy: GitHub Flow

Chosen because there's a single long-lived branch (`main`) that is always
deployable, feature branches are short-lived, and every merge to `main`
automatically ships to staging. This maps directly onto the CI/CD setup:
there's no `develop` branch to keep in sync, so "merged to main" and
"deployed to staging" can be the same event without ambiguity.

## Branches in this repo

- `main` — always green, always deployed to staging on merge.
- `feature/human-readable-uptime` — the feature branch for this task (see PR below).
- `bug/broken-test-demo` — deliberately broken branch used to prove CI blocks merges.

## Local dev

```bash
npm install
npm run lint
npm test
npm start
```

## Docs

- `docs/PR_DESCRIPTION.md` — the pull request description
- `docs/REVIEW_LOG.md` — self-review + simulated reviewer round-trip
- `docs/REFLECTION.md` — Part C write-up
