# YottaMod for Claude

Your AI. Under control. Ask Claude what happened in a project, what it cost and
what is still open, answered from your local YottaMod data.

![Claude Code briefing a project from YottaMod: activity, usage and spend, verified outcomes and unfinished work](https://yottamod.com/assets/listing/claude-code.png)

Screenshots show invented sample projects and amounts.

Install in Claude Code:

```
/plugin install yottamod --marketplace xavluiz/yottamod-plugins
```

- `/yottamod:briefing`: activity, usage and spend, verified outcomes and unfinished work.
- `/yottamod:spend`: this month's spend, month-end forecast, cache hit rate and top models.
- `/yottamod:weekly`: this week's review, Monday through now.

Read activity, reported usage, project decisions, verified outcomes, and open
work for one enrolled YottaMod project. Configure the connector with the
existing YottaMod data directory and the UUID of the project you want Claude
to read. Use `/yottamod:briefing` in a local Claude Code or Cowork session with
access to that directory.

The server runs on Node 24 or 26 and opens YottaMod's SQLite database read-only.
This private plugin contains no collection hooks. MCP results you request can
enter Claude's model context.
