# Wovo skills

Agent skills for turning what your AI agent builds into pages worth keeping — from [Wovo](https://wovo.dev), the versioned, private-by-default library for the HTML your agents make.

Install with the [skills](https://www.skills.sh) CLI:

```bash
# both skills
npx skills add theshajha/wovo-skills

# just one
npx skills add theshajha/wovo-skills --skill visual-explainer
```

Works with Claude Code, Cursor, and other agents the `skills` CLI supports (`-a claude-code`, `-g` for global install).

## Skills

### `visual-explainer`

Turn a long-form source — an article, essay, report, paper, or thread — into a single self-contained HTML page that makes the argument **visual**: charts carry the claims, diagrams carry the structure, prose shrinks to captions. Use it whenever the instinct is to just "prettify" the text. Pairs well with the [`frontend-design`](https://github.com/anthropics/skills) skill for the design craft.

### `wovo`

Publish the HTML your agent builds to your Wovo library as the natural last step, and get back a live link — private by default. First run connects your tool in one step:

```bash
npx @gowovo/wovo setup
```

## Links

- **Wovo** — https://wovo.dev
- **CLI + MCP** — [`@gowovo/wovo`](https://github.com/theshajha/wovo-cli)

MIT © Shashank Jha
