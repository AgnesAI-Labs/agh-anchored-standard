# Anchored Context Gate

Keep auto-injected context out of the first model request, and have it return
on the second round.

## What is gated

- Runtime context snapshots: sandbox and approval policy summaries plus any
  third-party context provider.
- Pre-step injected messages: skill catalog reminders, workspace instruction
  digests, time and terminal context, and hook output.

## What always passes

- The messages the current step claims.
- Explicit user-initiated skill gestures.

## Reopening

The gate opens on the first durable tool call or assistant message, whichever
comes first. A compaction boundary closes it again so the first post-compaction
request is a clean second first request.

## Subagents

By default subagents start already promoted. Gate them too when a delegated
first request must not reintroduce uncontrolled context.
