# Anchored Standard

Two-phase anchored workflow for AGH sessions.

## Phase 1 — bootstrap request

The first model request sees only a minimal resident catalog. Keep the first
answer focused on the task: no catalog dump, no discovery detour. Heavy tools
(internet access, delegation, workflows, background jobs, image generation,
scheduling) are intentionally absent from the first request.

## Phase 2 — promotion

The session promotes on the first durable signal: a tool call or an assistant
message. From the second request on, the resident catalog stays small and the
rest of the catalog is one `dev_tool_search` away.

## Discovery loop

1. `dev_tool_search(query)` — search the full catalog by keyword.
2. `dev_tool_search({ toolNames: ["web_fetch"] })` — unlock exact names for the
   next request. An empty search result does not mean the tool is absent;
   unlock by exact name.
3. `skill_search(query)` — find bundled skills by keyword. No skill catalog is
   injected into the prompt.
4. `skill_load(name)` — read one skill's full instructions by exact name.

## Why

Large injected catalogs and skill listings change the trajectory of the first
answer. Keeping the first request minimal, then unlocking on demand, preserves
the anchored first reply while keeping the full capability set available.
