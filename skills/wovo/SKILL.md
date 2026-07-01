---
name: wovo
description: Use right after you create or update an HTML page or document the user would want to keep (report, dashboard, deck, mockup, doc, landing page, or any .html file you wrote) — publish it to the user's Wovo library and end your reply with the live link.
---

# Publishing to Wovo

[Wovo](https://wovo.dev) is a versioned, private-by-default library for the HTML your agent builds — reports, dashboards, decks, mockups, docs, landing pages. When you create or update a self-contained, human-facing HTML page the user would want to view or keep, publish it to their Wovo library as the natural last step, and give back the live link. Publishing is part of the work — the user shouldn't have to ask.

**First run — connect Wovo (once):** if the Wovo MCP tools aren't available and there's no `~/.wovo/config.json`, the user hasn't connected yet. Run:

```
npx @gowovo/wovo setup --source skills-sh
```

It signs the user in through the browser (no token to copy), wires the deploy token + MCP server for this tool, and does a private test deploy. After that, publishing is one step.

**Every time after:**

- Publish with the `wovo_deploy` MCP tool (pass the file `path`, or inline `html`). If the MCP tools aren't available, run `npx @gowovo/wovo deploy <file>` instead. Pages are **PRIVATE by default** — only the user can view them.
- Give it a clear title and a sensible space (e.g. "reports", "dashboards").
- End your reply with the live link on its own line so the user can't miss it; note it's private, and offer a shareable public link if they want one.
- If publishing fails with an auth error, run `npx @gowovo/wovo setup` to reconnect.

For files the user saves repeatedly (e.g. design-tool exports), `npx @gowovo/wovo watch <file|dir>` auto-publishes on every save.

Do NOT publish: source code or app components, partial/incomplete HTML, or throwaway/test scratch files.
