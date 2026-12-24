# YottaMod local plugin 0.6.40

Your AI. Under control. Ask Codex about your AI spend, plan limits and
projects, answered from YottaMod's local record. Requires local Node 24 or 26.

![Codex answering $yottamod spend: month-end forecast, cache hit rate, spend per commit and top models](assets/screens/codex.png)

Screenshots show invented sample projects and amounts.
Existing legacy installations require the separately approved identity migration
in `docs/YOTTAMOD_MIGRATION.md`; never co-install the old and new plugin.
The source checkout needs `npm ci && npm run check` before installation. A
packaged marketplace already contains `runtime/cli.mjs`, `runtime/hook.mjs` and
`runtime/mcp.mjs`; no install-time downloads occur.

From the marketplace root, initialize and explicitly enroll only authorized
repositories:

```sh
node plugins/codex/runtime/cli.mjs init
node plugins/codex/runtime/cli.mjs enroll --path /absolute/path/to/authorized/repo
node plugins/codex/runtime/cli.mjs health
```

Data is outside repositories: `~/Library/Application Support/YottaMod` on macOS
or `${XDG_DATA_HOME:-~/.local/share}/yottamod` on Linux. An absolute
`YOTTAMOD_DATA_DIR` override must be shared by all YottaMod processes.

Only after explicit authorization, add this marketplace root with
`codex plugin marketplace add /absolute/path/to/marketplace-root` and install
`codex plugin add yottamod@yottamod-local`. Start a new session. Review/trust
hooks separately in desktop Settings > Hooks / Review hooks, or CLI `/hooks`
where supported. No trust bypass is needed or recommended. Manually installed
desktop hooks are documented; source tests alone do not prove client activation.
Phase 2 verified desktop visibility and live collection through repository hooks
when this alpha did not discover bundled hooks. Source checkouts provide the
explicitly authorized `scripts/codex-local.mjs install --authorize-install --project-hooks`
utility, with backups, enabling the plugin in every Codex chat (collection still records
only enrolled projects); `npm run codex:inspect`
reports actual scope and trust. Hook-bearing plugins cannot use the public directory.

Type `$yottamod` in Codex for today’s activity.

In desktop Codex, open Plugins and find YottaMod in your installed plugins (local
marketplace: `yottamod-local`). After an authorized update, start a new chat with
the app's New chat action; the plugin is on in every chat. Existing chats may retain
an older skill list. Type `$` and choose YottaMod; if the picker qualifies the
name by plugin, select that entry. The main skill's name is `yottamod`.

- `$yottamod usage` — today's recorded tokens by agent and model, with which
  agents reported nothing. Add `yesterday`, `week` or `month` for another window.
- `$yottamod spend` — this month's spend the way the dashboard's Spend view shows
  it: reported charges, plans and subscriptions, agent estimates and
  API-equivalent estimates, each labelled and never added together. Add
  `today`, `yesterday` or `week` for another window. Live plan limits and reset
  times stay on the dashboard. The month view adds an efficiency table: month-end
  forecast against last month, cache hit rate, context per reply, spend per
  recorded commit and per finished task, and the top models by spend.
- `$yottamod` — a usage-and-spend headline, then today's observed activity
  (with spend today, spend this month, the month-end forecast and cache hit
  rate) and tracked unfinished work.
- `$yottamod weekly` — this week's briefing, Monday through now, with dates.
- `$yottamod dashboard` — open the installed Mac dashboard; `$yottamod dashboard spend`
  opens its Spend view. Every result ends with an Open in YottaMod link to the
  matching view.
- `$yottamod chat` — open Chat in the Mac dashboard.

Reads preserve existing collection consent. Missing reports are unavailable,
not zero. Report counts are separate from token totals. These are retained
project observations, not a full provider bill. To open the visual Mac dashboard,
open YottaMod from Applications, or choose **Open Dashboard** in its menu-bar
menu. A valid trial/license is required for paid dashboard views; free local
plugin reads do not start a trial.

Ask Codex for daily/weekly briefings, project decisions, unfinished work or agent
effectiveness. Five skills use twenty-three local MCP tools. Task success requires
an explicit user-confirmed outcome with retained project evidence. Missing usage
and cost remain unavailable. Session elapsed time is not human work.

Collection receives hook input transiently, stores allowlisted metadata only,
never reads transcripts and never sends runtime telemetry. Selected MCP results
can enter Codex model context. Memory writes are off unless the user explicitly
enables `YOTTAMOD_ALLOW_WRITES=1` for the MCP process and requests a specific
mutation. Use `YOTTAMOD_PROJECT_ID` to restrict that process to one project.

Use the bundled CLI `--help` for pause/resume, exclusions, retention (default 90
days), local export, recovery and deletion. Activity deletion is separate from
uninstallation; exports and OS backups remain outside that deletion.

On an explicit uninstall request, run `codex plugin remove yottamod@yottamod-local`
then `codex plugin marketplace remove yottamod-local`, and restart sessions.
If repository fallback hooks were installed, first remove only the groups
marked `YottaMod metadata` from `.codex/hooks.json` and disable this plugin in
the project config, preserving other settings. Plugin removal does not remove
separately configured project hooks.
This preserves local data. Use CLI `purge --all --confirm-delete` to clear
activity/enrollment and pause collection before stopping processes and removing
the dedicated data directory. Never delete an arbitrary environment-provided path.

Read the marketplace package's PRIVACY.md and DEPENDENCIES.md, or the private
repository docs, for details. No public YottaMod license is granted.

0.2.0 must be activated only after the stopped-writer schema upgrade documented
in [installation](../../docs/INSTALLATION.md). The existing installed plugin is
not replaced by building source. Claude Code is a separate adapter/settings
proposal, not an automatically installed integration.

0.3.0 adds get_human_activity. The installed 0.2.0 cache remains usable with its
21 tools until an explicitly authorized refresh. Building does not update it.
The shared SQLite schema remains v2; editor intervals do not create agent spans.
