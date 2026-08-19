# Part C — Reflection

Branching and review discipline is the actual quality gate here, not the
pipeline. CI can only catch what you thought to write a test for. Code
review catches the things you *didn't* think to test, because a second
person questions assumptions the author stopped seeing.

That's exactly what happened in Part A. My first draft of `formatUptime()`
had no input validation — it worked, `npm test` was green, and CI would
have happily merged it. It took a reviewer (myself, role-playing a
teammate) asking "what happens on bad input?" to surface the gap. No test
existed to catch it because I hadn't imagined the failure mode. Once
flagged, I added the guard *and* the tests for it — so the fix that came
out of review is what actually made CI meaningful for that function going
forward. Without the review step, a subtly unsafe utility would have
shipped to staging with a fully green pipeline, because green pipelines
only prove "the tests I wrote pass," not "this code is correct."

A concrete example of the kind of bug review catches before CI ever sees
it: a teammate merges a PR that changes a shared utility's return type
(e.g. a function that used to return `null` on "not found" now throws
instead), but every existing caller still checks for `null`. Every unit
test for the utility itself still passes — the function does what its own
tests describe. CI is green. But three call sites now have unhandled
exceptions in production, and no test flagged it because none of those
callers were touched or retested. A reviewer scanning the diff for "who
else calls this, and did they update?" catches that in thirty seconds;
CI, with no awareness of API-contract changes across files, does not.

That's the real link between the two halves: branching/review discipline
reduces the *blast radius and likelihood* of what reaches the pipeline,
while CI/CD guarantees that whatever does reach it can't skip the tests
that exist. Neither substitutes for the other — review catches what you
didn't test for, CI enforces what you did.
