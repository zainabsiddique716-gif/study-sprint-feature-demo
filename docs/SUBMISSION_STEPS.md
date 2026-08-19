# How to finish the submission (5–10 minutes)

Everything below is already built and committed locally — branches, commits,
CI/CD workflows, PR docs, review log, reflection. What's left needs a real
GitHub repo, because two deliverables genuinely require GitHub's UI:

1. Screenshot of a **successful** pipeline run (staging deploy)
2. Screenshot of a **blocked/failed** pipeline run (broken branch)

## Steps

1. **Create an empty repo on GitHub** (no README/gitignore — this repo
   already has them), e.g. `study-sprint-feature-demo`.

2. **Push everything:**
   ```bash
   cd study-sprint-feature-demo
   git remote add origin https://github.com/zainabsiddique716-gif/study-sprint-feature-demo.git
   git push -u origin main
   git push -u origin feature/human-readable-uptime
   git push -u origin bug/broken-test-demo
   ```

3. **Turn on branch protection** (Settings → Branches → Add rule on `main`):
   - Require status checks to pass before merging → select `lint-and-test`
     (the CI job name) once it's run at least once.
   - This is what makes Part B.6 real: the PR merge button is disabled
     until CI passes.

4. **Open the real PR** for the good feature:
   - `feature/human-readable-uptime` → `main`
   - Paste `docs/PR_DESCRIPTION.md` as the description.
   - Add the comments from `docs/REVIEW_LOG.md` as actual PR review
     comments (you can leave them from your own account, or ask a
     classmate to leave the "Changes Requested" review for a real
     second-person review — either satisfies Session 7's requirement).
   - Watch the `CI` workflow run automatically on the PR → **screenshot
     this once it's green** (this + the merge is your "successful
     pipeline run" evidence; after merging, `Deploy to Staging` fires
     automatically on `main` — screenshot that run too, since it's the
     one that actually deploys).
   - Merge with **Squash and merge** (already reflected in the local
     history — GitHub will ask you to confirm the same squash commit
     message).

5. **Open the second PR** for the broken branch:
   - `bug/broken-test-demo` → `main`
   - Because branch protection requires the `lint-and-test` check, the
     "Merge" button will be **greyed out / blocked** once CI fails.
     **Screenshot this** — the red ✗ next to the check, and the disabled
     merge button, is the required evidence for Part B.9.
   - Close this PR without merging (don't fix the bug — it's supposed to
     stay broken as the demo).

6. **Set up environment protection for production** (optional but matches
   `deploy-production.yml`): Settings → Environments → `production` →
   Required reviewers. This is the second, independent manual gate on top
   of `workflow_dispatch`.

7. Zip or link the repo, gather the two screenshots, and drop them next to
   `docs/REFLECTION.md` — that's the full deliverable set.
