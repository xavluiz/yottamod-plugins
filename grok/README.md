# YottaMod for Grok Build

Your AI. Under control. Ask Grok what happened in a project, what it cost and
what is still open, answered from your local YottaMod data.

Install in Grok Build:

```
grok plugin marketplace add xavluiz/yottamod-plugins
grok plugin install yottamod --trust
```

Then start a new session in a project YottaMod tracks.

The Grok Build desktop app and Cursor can also show the plugins you added to Claude Code. If YottaMod is
already listed there, you don't need to add it again.

- `/yottamod:briefing`: activity, usage and spend, verified outcomes and unfinished work.
- `/yottamod:spend`: this month's spend, month-end forecast, cache hit rate and top models.
- `/yottamod:weekly`: this week's review, Monday through now.

There is nothing to configure: the plugin reads the tracked project Grok was
started in, and never an untracked folder. The desktop app doesn't say which
folder is open, so there Grok passes the chat's folder and YottaMod answers only
if you track that project. It reads activity, reported usage,
project decisions, verified outcomes and open work for that one project.
YottaMod does not read Grok Build's own usage yet.

The server runs on Node 24 or 26 and opens YottaMod's SQLite database read-only.
It makes no network requests and needs no credentials. The plugin has no hooks
and collects nothing. MCP results you request can enter Grok's model context.
