# agh-anchored-standard

Two-phase anchored preset for AGH: the first model request keeps a minimal
resident catalog, then the full tool and skill catalog is unlocked on demand
through three discovery tools.

## Tools

| Tool | Purpose |
| --- | --- |
| `dev_tool_search` | Search the full tool catalog by keyword; unlock exact names for the next request |
| `skill_search` | Search bundled skills by keyword without injecting a catalog |
| `skill_load` | Read one bundled skill's full instructions by exact name |

## Skills

- `anchored-standard` — the two-phase bootstrap/promotion workflow.
- `anchored-context-gate` — keeping auto-injected context out of the first request.

## Install

```sh
agh plugins pack agh-anchored-standard agh-anchored-standard.tgz
agh plugins add agh-anchored-standard.tgz
```

## License

MIT
