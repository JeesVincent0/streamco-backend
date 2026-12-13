## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update src` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

## Streamco server guidance

- Read `AGENTS.md` before changing this repository. It is the detailed source of truth for the current modules, runtime wiring, authorization, persistence, and development commands.
- Keep changes focused and follow the feature module's existing domain, application, infrastructure, and presentation boundaries.
- Preserve API routes and payloads, cookie behavior, role and scope checks, persistence field names, and queue contracts unless the task explicitly changes them.
- Do not assume the README describes the current implementation; confirm behavior in `src/`.
- `npm run build` is the repository build command. `npm run lint` and `npm run format` modify files, so inspect their diff before accepting those changes.
