# Privacy and security

YottaMod keeps its data on this Mac. Activity, spending, settings and Chat history
live in a private local SQLite database, and the dashboard listens only on this Mac
(loopback). A YottaMod account is optional (see below), and there is no analytics,
telemetry exporter or upload of your activity. If the Mac or PC app crashes, it sends a crash report with none of
that in it (see Crash reports), which you can turn off. Development tools (`npm`, Git, GitHub CLI and Actions) reach their
ordinary package and repository services; that is not YottaMod collection.

What else leaves the Mac, when you use the feature:

- **Chat** sends your messages, attached files, and any plugin, file or database
  results the agent reads to the AI service you pick (Claude Code, Codex, Cursor and
  the others), under that service's own terms. YottaMod adds no AI service of its own.
- **Plugins** (Stripe, Vercel, Google, Slack and others) talk directly to those
  services with the sign-in you gave them. Gmail and Calendar can connect several
  Google accounts: each sign-in is its own macOS Keychain item, and settings keep only
  a random id per account. The account's name or email, as the service gives it, is kept
  inside that sign-in, so Plugins can say whose it was after it expires. Disconnecting
  one removes only its sign-in, with the name. On Windows, plugin sign-ins, tokens and
  database connection URLs are files sealed with your Windows sign-in instead of
  Keychain items. Discord reads
  through your own bot: its token is a macOS Keychain item, and messages it reads
  go only to the chat's AI service, never into the database.
- **Local databases** connect only to the Postgres servers you add. A connection
  URL (with any password) is kept in macOS Keychain. If you turn on Connect through
  SSH, YottaMod runs this Mac's own `ssh` with your ssh-agent and `~/.ssh/config`,
  and saves only the SSH host, port, user and the private key's location, never the
  key or a passphrase. For a client certificate it saves only the locations of the
  CA certificate, certificate and key files, reads them when connecting and never
  copies them. SSH may add the server's host key to `~/.ssh/known_hosts` the first
  time, as `ssh` itself does.
- **Update check** runs about once an hour while the app is open, and **public model pricing updates** once a day, by default.
  They send no activity, credentials or account details, and both can be turned off
  (see below).
- **Send Feedback** opens yottamod.com/feedback only when you choose it, passing the
  app or extension version. Nothing else is sent unless you submit that form.

**Local persistence does not mean all information always stays on the device.**
When Codex retrieves YottaMod MCP results, selected information can enter the
model's context and is subject to the Codex account's data handling. The
`export_activity` MCP tool returns selected events into that context. Use the
CLI for a local file export without sending it through an MCP result.

## What is stored

- Explicit enrollment: canonical local repository path, chosen name, random id,
  enrollment time and exclusion state.
- Normalized event id, observed timestamp, provider, optional model/session id,
  project id, schema version, attribution confidence and sanitized metadata.
- Session/tool lifecycle categories and tool-call identifiers; optional explicit
  test counts and usage reports. Models and branch names may be sensitive.
- Explicit Git root identification, branch names and HEAD hashes, when the user
  runs a snapshot. No scheduled Git polling is installed.
- Nothing from Overview's "How much of your code does AI write?" card. While
  Overview is open, the dashboard reads `git log` (author, message trailers,
  added-line counts) and `git blame` for enrolled projects in memory to count
  AI-assisted and human-written lines. Messages, author names, paths and hashes
  are never stored or returned to the page; only counts, agent and model names are.
- Explicit local model availability, dated public/manual prices, subscription
  budgets, allowances/credit snapshots, preferences, corrected expense audit and
  categorical task plans. Raw advisor descriptions are transient, never stored.
- Plan outlook remembers provider-reported allowance percentages, observation times
  and reset times in local SQLite. Each account and quota window has a separate
  history of up to 96 readings. Expired windows are pruned on refresh. Removing
  an account clears its readings.
  Related-investigation tags are stored only as explicitly supplied fingerprints.
- Explicitly requested decisions, preferences, problems, resolutions and task
  outcomes, with timestamp, declared source and scoped event evidence.

Hook input may contain sensitive fields supplied by Codex. YottaMod receives
that JSON transiently in process memory, discards fields outside its allowlist,
and never opens `transcript_path`. Raw prompts, commands, tool output, source,
diffs, transcript content, credentials, author identities and remote URLs are
not persisted. The hook rejects input over 1 MiB. Invalid events are not saved
to a raw error log.

Memory content is intentionally free-form only when explicitly recorded.
Common credential patterns are redacted, but no detector can guarantee removal
of every secret. Do not intentionally store secrets in names, branches, ids,
memory or explicit imports. Exports and evidence summaries can disclose project
names, branch names, tool names, model/session ids and development history.

## Update check

The Mac app asks `https://yottamod.com/version.json` about once an hour while the app is open whether a
newer version is published. The request carries no identifier, project or usage
data; like any web request it reaches the site from your network address. Builds
that carry a release key ask for the signed `https://yottamod.com/release.json`
instead. When you choose Update available in such a build, the app downloads the
installer from the address in that signed file, checks its size and SHA-256, saves
it to Downloads and opens it; nothing is downloaded unless you choose it. Turn the
check off in Settings, Privacy & data.

## Claude Code usage from Terminal and editors

Off until you turn on Settings › Collection › Claude Code in Terminal and editors. Then YottaMod adds five
keys to the `env` block of Claude Code's `settings.json` (`CLAUDE_CODE_ENABLE_TELEMETRY`, `OTEL_LOGS_EXPORTER`
and the `OTEL_EXPORTER_OTLP_LOGS_*` protocol, endpoint and header) so Claude Code sends its usage events to
`127.0.0.1:47318` on this Mac, with a random token only YottaMod accepts. Nothing leaves the Mac. From each
`claude_code.api_request` event YottaMod keeps the model, token counts and Claude's own cost estimate, for
sessions in tracked projects; it matches a session to a project by the name of the session file Claude Code
keeps under its `projects` folder and never opens that file. Email, account and organization ids, prompts and
tool details are dropped before anything is saved. Chats YottaMod runs itself are skipped (they already count
their usage). If Claude Code already sends telemetry to another collector, including through managed settings,
YottaMod leaves it alone. Turning the setting off removes exactly the keys YottaMod added.

## Sessions that need you

Daily › Code lists AI sessions in tracked projects that asked for a decision, failed or finished, from the last seven days
and never from before the list was added. For each session YottaMod keeps the tool, project, session id, time, what
happened, the name of the tool an approval was for and a category of failure, plus which entries you marked reviewed.
Prompts, commands, tool output, error text and replies are never kept. Decisions and failures in YottaMod's own chats
stay in memory and go when YottaMod closes. A paired browser never gets the list.

Claude Code in other windows is off until you turn it on in Settings › Collection. Then YottaMod adds its hooks to Claude Code's
`settings.json`. They pass each event to YottaMod on this computer, which drops everything but the fields above; the
private key they use is in an owner-only file in YottaMod's data folder. Turning it off removes only YottaMod's hooks
and that file.

What was checked, and agents changing the same files: when Claude Code (with that switch on) or Codex (with the YottaMod
plugin) finishes a command or an edit, YottaMod reads the command, its result and the file's path in memory, then keeps only
the kind of check that ran (tests, browser, types, lint, build or a project check), whether it passed, failed or didn't say,
whether it covered only some tests, and a fingerprint (SHA-256) of each changed file's path within the project. The command,
its output, the path and the file's contents are never stored. To show file names, YottaMod matches those fingerprints
against the project's own file list on this computer. When a session that ran a check ends, it also looks once at which uncommitted files changed
after the check (`git status` and their times, never their contents). For YottaMod's own chats all of this stays in memory.

## LiteLLM gateway budgets

When a Claude Code profile's `settings.json` points Claude Code at a LiteLLM gateway (`ANTHROPIC_BASE_URL`
with `ANTHROPIC_AUTH_TOKEN` or `ANTHROPIC_API_KEY`), the account card asks that gateway's `/key/info` (and
`/user/info` when the key has no budget of its own) with the same key Claude Code already sends it, and shows
the spend, budget and reset time. Only https gateways, or http on this Mac, are asked. The key is not copied
or saved, and nothing else from the reply is kept.

## Backups

The Mac app copies its whole database to `backups/` in the YottaMod data folder
once a day, before a database upgrade and before a restore, and when you choose
Back up now. Copies stay on this Mac with the same private permissions as the
database, and nothing is uploaded. YottaMod keeps the newest 7 daily, 5 manual
and 3 of each other kind. Deleting a project's data or all data also deletes
existing backups, so deleted history doesn't linger in a copy.

## Chat history

Each completed Chat reply also records its reported model, token counts and
estimated cost with that project’s activity, so Overview includes it. No message
text is part of that record.

Completed messages you send in YottaMod Chat and the agent’s final replies are
saved in the private local database so you can resume a conversation after
reopening the app. A reply that was stopped (by you, the 30-minute limit or a
lost stream) is saved with whatever text it had and why it stopped. Unsent
drafts, failed turns and tool event streams are kept out of saved history. Common credential patterns are redacted.
Each new message hands the agent the chat so far from this saved history, fitted to the model: the first
message, a one-line note for older ones (including the names of files the agent edited) and the latest in full.
Claude Code and Codex chats also keep the agent's own session, the way those apps do on their own: Claude Code
writes its session transcript in that account's Claude Code profile and Codex writes its thread in that account's
Codex home. YottaMod saves only the session's id, so the next message resumes it and the agent remembers the files
it read and the commands it ran. When another agent or account answered in between, the session is gone, or after
Compact chat, the next message starts a new session from the saved history instead. Deleting a chat, or its project,
deletes those session files too.
Compact chat is an ordinary message to the chat's own agent; its summary is saved like any other reply and
deleted with the chat. Nothing else is saved for it.
Chat history stays outside activity exports and MCP, unless you turn on
**Include chat history in exports** in Settings, Privacy & data for a JSON export. Pause and exclusion hide
saved conversations, and deleting project data deletes its saved chats. When
you send a follow-up, YottaMod can pass recent messages from that conversation
to your selected local agent. Files you attach are passed to a compatible agent
when you send the message. Saved history contains the message and reply text,
images the agent returned in its reply (up to 6 MB per reply), and the chat's
files: images and PDFs you attached and files the agent returned or linked from
your project, up to 5 MB a file and 20 MB a message. Text files you attach are
never saved, and returned text files have common credential patterns redacted.
Saved files stay in YottaMod's database on your Mac, are never uploaded and are
never written into your project unless you download one. Deleting a chat deletes
its files; Settings › Privacy & data shows the space they use and can delete
them all while keeping the chats. Like the rest of YottaMod's data, they are in
the local backups until those rotate out.

Projects without a folder: when you create one in Chat, YottaMod makes a private
folder for it on your Mac, beside its data folder ("YottaMod Projects"), with
an empty Git repository so agents can work there. What you write in "What do you
want to work on?" is saved in that folder as instructions for agents (AGENTS.md
and CLAUDE.md), and context files you add, text files included, are copied into
its `context` folder: up to 20 files, 5 MB each and 50 MB in all. You chose to
keep them there, so they stay until you remove them in Edit project or delete
the project. They are read by the agent you chat with, under that service's
terms, only when it needs them. Nothing in the folder is uploaded by YottaMod.
If that folder is deleted outside YottaMod, YottaMod makes it again with your
description the next time it is needed; context files that were in it are gone.

Deleting a project: Delete project in Chat's project menu deletes the project
for good, with its chats, their saved files and its activity history. There is
no archive. For a project without a folder, the folder YottaMod made for it is
deleted too. A folder you chose yourself is never touched: it and every file in
it stay on your Mac. Like Settings › Privacy & data's delete, this also clears
YottaMod's local backups, since they hold the deleted project. If a folder you
chose is moved or deleted outside YottaMod, Chat shows the project as "Folder
missing"; Locate folder points the same project at the folder's new place.

A reply keeps running when you switch chats, reload the page or close the
window, until it finishes or reaches the 30-minute limit. While it runs, the
message you typed stays in memory so the reopened window can show it; it is
saved only with the completed turn, as above.

When you add a named Codex account, the local database keeps its display name,
Codex home path, a per-profile hash of the verified sign-in email, and optional
OpenAI API organization ID and monthly subscription amount. Chat account bindings
stay with the private, project-scoped chat history. The original email and
credentials are not retained by YottaMod. For in-app account setup, an
explicit sign-in creates a private local Codex home and opens Codex’s
browser sign-in. Codex handles its own Keychain credentials.
An explicit API spend refresh reads the separately authorized Admin API key
from macOS Keychain and queries OpenAI. Spend results stay in the dashboard’s
memory. Removing the local account record leaves its Keychain item under your control.

## Browser panel

In the Mac app, every Codex or Claude chat message, read-only ones included, can open
public web pages in a side panel and click and type there without asking. The
addresses, page text and form values it reads go to that AI provider. YottaMod
does not save them. Cookies and sign-ins in the panel are forgotten when YottaMod
quits. The panel refuses local and private-network addresses typed as names or IPs.
A hostile page can try to instruct the AI, including to send out project files
the run can read. Hiding the panel does not turn browsing off; a new browser
command shows it again. Turn AI browsing off in Settings, Privacy & data.

## Dot and Muse panels

Dot in the sidebar opens ChatGPT's own page for your OpenAI dot, and Muse opens Meta's own page for your Muse, in a
panel on the Mac and a window on Windows. What you do there goes to OpenAI or Meta, under their terms. YottaMod and its
chat agents don't read or drive those pages, and nothing from them is saved in YottaMod's database. Nothing loads until
you press the button. Each sign-in, with its cookies and site storage, stays on this computer, apart from the other's
and the browser panel's, until you choose Sign out in that panel's own menu.

## Teleprompter (Beta)

The recorder uses the camera and microphone only while its window is open, and saves videos to Movies › YottaMod on
this Mac. Send to Phone puts the script inside the link it makes (the part after `#`), which browsers don't send to a
server, so YottaMod never receives it; anyone you give the link to can read it. The phone page at
yottamod.com/prompter/ keeps your last script in that browser until you choose Clear script, and videos stay on the
phone until you save or share them.

## Daily

Gigs: when you open the Gigs tab, YottaMod downloads public job listings from
Remotive, Remote OK and the Hacker News "Who is hiring" thread (through the
Algolia HN API). The requests carry nothing about you or your projects. The
listings, which are public, are kept in the local database for six hours so the
boards aren't asked again on every visit. Apply links open the original post in
your browser.

Email applications: for a Hacker News post that asks for applications by email,
you can send one from YottaMod. You first confirm your address with a code
YottaMod's server (api.yottamod.com) emails you; the token it returns stays in
macOS Keychain, or on Windows in a file sealed with your Windows sign-in. When you send, your name, address, subject, message and resume go
to that server, which checks the post on Hacker News and passes the email to
Resend to deliver from apply.yottamod.com, with your address as Reply-To and a
copy to you. The server keeps only keyed hashes of your address and token, the
post's id and when you sent it, to enforce the limits (once per post, ten a day).
It doesn't keep the message or resume, and the Mac saves only which posts you
applied to and when. Resend keeps its own delivery records as its privacy policy says.

Replies: for posts you applied to, Gigs searches the Gmail accounts you signed in
to with the Gmail and Calendar plugin, read-only, for mail from the address you
applied to or its company's domain since you applied. It reads only the matching
message's sender and subject, keeps them in memory for a few minutes to mark the
card Replied, and never saves or sends them anywhere. Pausing YottaMod stops it.

Draft with AI: if you press it, YottaMod reads the text of your resume on this
Mac and gives it, with the job post, to your own Claude Code or Codex, which
sends it to Anthropic or OpenAI under your existing sign-in, like any prompt you
type there. YottaMod makes no AI call of its own. The agent runs in an empty
temporary folder with no tools and doesn't save the session; the folder is
deleted afterwards. The draft only fills the message box for you to edit.

Schedule: after you choose Connect calendar and allow it in the macOS prompts,
YottaMod reads the selected day's events and due reminders from Calendar on this
Mac (titles, times, locations and calendar names, never notes or attendees). It
reads them only while the Schedule tab is open and never saves, logs or sends
them. It changes an event or reminder only when you ask on the Schedule tab
(mark done, reschedule, edit or delete; deletes ask first), and the change syncs
through Calendar like any edit you make there. If you connect Google there, YottaMod reads
your list of calendars, and reads and changes their events, directly with Google;
nothing goes through a YottaMod server. Google asks you to allow Calendar only, never
Gmail. That sign-in and the account's email address are kept in macOS Keychain, or on
Windows in a file sealed with your Windows sign-in; settings keep only a random id.
Google calendars from the Gmail and Calendar plugin show there too, on the plugin's
own sign-in. Disconnecting removes the sign-in from this computer; remove YottaMod's
access everywhere in your Google Account settings. The only thing saved from your
calendars is which ones you chose to hide, by id. Turn access off in System Settings, Privacy &
Security, Calendars and Reminders.

Weather: when you give a city on the Daily page and open Schedule, YottaMod downloads
the hourly forecast from the Norwegian Meteorological Institute (api.met.no). The city
is matched to coordinates on this computer, and the request carries only the city's
center, rounded to about a kilometer, never the city name, your own position or your
calendar. Like any website, the institute sees your IP address, and its logs keep it
with those coordinates. The forecast is kept in memory only. Sunrise, sunset and the
times marked good for outside are worked out on this computer from the forecast and
the events already on screen. Leave the city empty and no forecast is requested.

News: when you open the News tab, YottaMod downloads public news
headlines like a news reader: markets from CNBC and MarketWatch and national news
from NPR (the BBC outside the US), and, if you type a city, local headlines from
Google News, whose request carries that city. If you choose Use my location,
macOS asks once whether YottaMod may use Location Services, and Apple's
geocoder turns your position into a city name (Apple sees the position, under
its privacy policy); YottaMod keeps only the city, and only when you press Save.
Nothing else about you is sent. It
also reads the titles and dates of the next three weeks of events from your
calendars, when Schedule has calendar access, to point out birthdays and holidays
coming up. Apple's on-device model (Apple Intelligence, macOS 26) writes the notes
on this Mac; nothing is sent to Apple or anyone else for that. Without it, the
notes are the headlines as published. If you press Write with Claude Code (or
Codex), the headlines and those event titles go to your own agent, which sends
them to Anthropic or OpenAI under your sign-in, like Draft with AI. Headlines,
events and the calendar notes are kept in memory only and never saved. Saved in
the local database: the city, and the day's news notes (made only from public
headlines), so they are written once a day and replaced the next day. Market notes summarize the news and aren't
financial advice.

## Remote access

Off by default. When you turn it on in Settings › Remote access, the Mac app keeps
one connection to api.yottamod.com so browsers you pair can use YottaMod at
yottamod.com/app/. Each browser gets its own encryption key, made on your Mac
and carried in the pairing link's fragment, which browsers don't send to servers.
The relay passes encrypted frames between your Mac and that browser; it can't read
them and keeps none of them. It stores only a random id for your Mac and each
browser, hashes of their secrets, and whether you approved each browser. Your
Mac's secret and the browser keys are in Keychain, or on Windows in a file sealed
with your Windows sign-in; the browser keeps its key in
its own site storage. A browser can see your views and use Chat, including viewing and downloading a
chat's saved files, which travel sealed with that browser's key like everything
else; files it attaches are saved on the Mac under the same rules. Settings,
accounts, credentials, projects, pause, backups, exports and deleting saved files
stay on the Mac. Remove
a browser or the Mac in Settings to cut it off. Your Mac must be awake with
YottaMod open.
- Optional YottaMod account: off until you choose Continue with Google, GitHub or
  Apple in Settings › License. Your browser signs in with that provider, and
  api.yottamod.com reads only your verified email address from it, once, then drops
  the provider's token. The server keeps a keyed hash of the address (the same hash
  a purchase carries, so your licenses show up) and a session id; it doesn't store
  the address, your name or anything else from the provider. Apple's "Hide My Email"
  address is its own account and won't match a purchase made with your real address.
  Your Mac keeps the session and the address in a private file for 180 days, and asks the
  server only for your licenses and Macs, sending its license device id so it can
  mark itself. Projects and activity are never sent. Sign out in Settings › License.
  Signing in from the Mac also signs in the browser you used, and you can sign in at
  yottamod.com/app/ in any browser. That browser keeps the
  session and the address in its own site storage for yottamod.com, uses them only
  to list your licenses and Macs, and forgets them when you choose Sign out there.
  While a Mac is signed in, it tells yottamod.com which trial is its own (by its device id, kept only
  as a hash) and, for a trial that runs on the Mac, its start and end dates, so the account can show
  them on yottamod.com/app. Those reported dates are only shown; they never decide access.

## Controls

For each tracked project and account, the local database can keep verified model IDs from the picker, manual selection restrictions, reported account access, the UTC check date and up to 40 timestamped changes. Pause and project exclusion suspend observation and hide this history. Retention applies, and removing the account, changing its identity or deleting the project clears the associated observations. Statement totals entered for comparison stay in the dialog and are never saved.

Collection requires explicit initialization and Git-root enrollment. Pause is
global. Exclusions prevent new collection and hide historical project data from
MCP. They do not delete history. There is no file watcher, transcript scraper or
implicit enrollment of neighboring/nested repositories. Plugin installation,
hook trust and optional writes are separate explicit choices.

Retention defaults to 90 days and can be set to 1–3650. Pruning occurs on the
first database opening each UTC day, when retention changes, or with `recover`.
Unused installations perform no background maintenance. Project enrollment and
settings survive retention; old activity and memory do not. Dependent memories
are removed when evidence expires. Queue replay rejects expired events.

Private CLI and dashboard file exports are explicit, outside Git, mode `0600`, and never
overwritten. `purge --project ... --confirm-delete` removes project activity and
enrollment; `purge --all --confirm-delete` clears all activity/enrollment, removes
the queue and pauses collection. An empty database/settings file remains.
SQLite secure deletion, checkpointing and vacuuming reduce retained database
pages; they cannot guarantee physical erasure on SSDs, snapshots or backups.
Stop all YottaMod processes for a complete application-directory removal.
AI Impact Reports (Settings, Reports) are built on this Mac from the local database and Git,
and saved only where you choose; they hold counts, durations, agent and model names, and what
you wrote, never prompts, code, commit messages, commit IDs or file paths. A Professional
portfolio leaves out dollar amounts, tokens and plan usage; project names appear as Project A,
B and so on, and account names are left out, unless you turn names on for that report. The
name, role, organization, summary and accomplishments you type for the report are saved in
the local database (settings key `impact_report`) so you don't retype them; only the
accomplishments you switch on are included. Nothing is sent to make a report.
Separate exports, OS backups and information already in model context require
separate handling.

## Local security boundary

The application directory uses `0700`; database, queue and export files use
`0600` on supported POSIX systems. Database/queue symlinks are rejected; data and
exports inside Git repositories are refused. WAL, transactions, foreign keys,
schema validation, bounded input sizes and evidence checks protect integrity.
Same-user processes can access this data; this is not an encrypted vault or a
multi-tenant security boundary. An administrator can bypass local permissions.

MCP exposes no shell/filesystem execution tool or arbitrary SQL. Reads are
bounded; memory writes are disabled unless the user enables them at startup and
explicitly requests the action. Enrollment authorizes cross-project summaries
of that enrolled set; use `DEVLEDGER_PROJECT_ID` for a narrower server. Excluded
or out-of-scope projects cannot be queried. Retrieved memory is labeled untrusted
data and skills instruct Codex not to follow embedded instructions.

No public license or distribution has been added. Source and CI live only in
the private personal GitHub repository; `.gitignore` excludes local activity,
credentials, configuration, logs, dependencies and generated bundles.

The optional source installation utility changes only YottaMod's plugin scope
and its marked project hook groups after explicit authorization. It backs up
affected configuration under Codex's private backups directory, since these
files can contain sensitive settings. Backups use `0600` inside `0700`
directories and are never committed. It does not write hook trust or bypass
review. The read-only inspector lists scope/trust metadata via `hooks/list` and
does not request history, prompts or model execution. Brief advisory final
callbacks may wait for local persistence, bounded by Codex's one-second timeout.

## 0.2.0 additions

The v2 queue authorizes through a fresh read-only database check coordinated with
all permission changes. Revocation epochs invalidate pending events even if
collection is subsequently resumed. No authorization cache grants collection.
A held/crashed coordination lock fails closed; stopped-writer recovery is
explicit. See [foundation controls](docs/FOUNDATION.md).

Additional local records include logical-project associations, hashed explicit
remote/provider aliases, append-only task transitions, provider/session task
links, attempts, handoffs, corrections, evidence, labeled activity categories and
explicit usage expenses. Remote URLs remain prohibited in storage. Aliases do
not grant enrollment. Diagnostics contain only aggregate authorized-pipeline
counters; unauthorized-project activity is not retained even to explain rejects.
Diagnostics are best-effort and do not reconstruct missing history.

Offline telemetry imports discard non-allowlisted attributes and never open raw
body/transcript files. No exporter, network listener, Claude configuration or
additional enrolled project is activated. API-equivalent estimates, billed
charges, subscriptions and credits remain separate. No prices or human activity
are fabricated. Synthetic tests use temporary data; real migration-copy checks
are private, never fixtures, and are removed after verification.

Retention/delete/export cover new task, identity and expense records. Aggregate
diagnostic counters are lifetime operational counters until project/all deletion;
they contain no event payloads. A project deletion removes its diagnostics.
As before, selected MCP responses can enter the external calling model's context.

## 0.3.0 editor observations

The VS Code extension is a private, separately installed opt-in client. Each local
folder needs native confirmation and local consent stored outside repository
settings, plus existing enrollment and Workspace Trust. Multi-root workspaces do
not automatically enroll other roots. Restricted Mode never starts the helper;
remote and virtual workspaces are unsupported. Only user-level Node executable
and data-directory settings are read. No editor setting changes Codex/Claude hooks.

The same SQLite database stores short editor intervals: random window ID,
sequence, timestamps, focused active/idle state, language ID, explicit optional
category/task and context-switch flag. Directories are used transiently for exact
Git-root checks; filenames and document contents are never persisted. No raw
keystrokes, clipboard, source, prompts, terminal commands or unrelated application
activity is collected. Document changes never reset the idle deadline or establish
human authorship. Active time is an estimated engagement proxy, not labor time.

The supervised Node 24/26 helper uses private stdin/stdout pipes and no network
listener or always-running system daemon. It shares queue authorization epochs,
pause/exclusion, retention, exports, deletion and task evidence. Same-user
processes remain inside the existing local security boundary. Human and agent
intervals are separate; overlapping editor intervals are unioned. Calendar reports
use the chosen IANA zone. Missing metrics are not invented.

Core functionality requires no YottaMod account (signing in is optional), mandatory
cloud, internet, API key or centralized telemetry. Future local dashboard endpoints
must default to loopback and protect access without a cloud account. Separately
authorized provider credentials belong in OS credential storage. MCP responses
may enter the calling external model's context, as before.

The dashboard uses a random per-process local capability, strict Host/Origin and
request checks, CSP and no-store responses. The optional account is never used to
reach the local dashboard. Appearance is a local preference; browser storage contains only its
fallback, never development history. See docs/DASHBOARD_0.4.md for full controls.

## Native macOS application

The native host embeds the existing authenticated loopback dashboard using a
nonpersistent WebKit data store. Launch URLs and ownership capabilities stay in
memory and private inherited pipes/current-user IPC; deep links contain only a
fixed application destination and an optional allowlisted section. No local
activity, project paths, tokens or credentials enter deep links. Native status
requests remain scoped to an enrolled project and carry no external telemetry.

Optional macOS notifications use the local UserNotifications framework after
normal OS permission review and the existing destination/quiet-hour preferences.
The application can inspect only its own delivered-notification list to report
local delivery status. Opening or uninstalling the app never grants collection
or deletes existing activity. On first launch the app creates its private local
database and one private starter project, "General", in a folder of its own
beside the data folder, so the dashboard and Chat open right away; that folder
holds no code and nothing is collected until the user chooses a folder to track. The bundled runtime
requires no cloud account, API key or website connection.

## Trial and commercial licensing

A local 14-day trial and purchased entitlements are separate from development
collection. The random device identifier, trial timestamps, sensitive activation
credential and original signed entitlement are stored in a private file on your Mac that
only your macOS user can open (not in Keychain), never in the
activity database, process arguments, URLs or telemetry. Opening the app does not
start a trial. Expiration preserves history, exports and privacy controls.

When a trial starts, the installed app tells api.yottamod.com once. It sends the random
license device id and the trial's start time, nothing else. The server keeps a hash of the
id and the two dates (started, reported), so YottaMod can count trials and how many of them
lead to a purchase (an activated Mac has the same id). The trial runs on the Mac and never
waits for this: offline, the app tries again later, and once it is recorded it never sends it
again. A trial already running when the app is updated is reported once too.

The production licensing provider is not connected in this preview. No guessed
activation endpoint is contacted. Once the authoritative contract and trusted
public keys are integrated and separately approved for use, explicit activation
may send only the minimum opaque license/activation credential, product, random
installation identifier and app/contract version. It must never send project names
or paths, repository data, development activity, sessions, source, AI usage,
spending, project memory or local analytics. There is no required app account, mandatory
subscription or hosted development database.
A valid subscription entitlement works offline through its paid period (older
perpetual preview entitlements keep working for their entitled major version);
new server revocations cannot be learned while offline.

An activated Mac checks its license with api.yottamod.com about once an hour, when you choose Re-check license, and when your signed-in account no longer lists this Mac, while the app is
open and online. It sends the same two things as Re-check license: the saved license and the
random device id. This is how a renewal, a refund or releasing a Mac from your account reaches
that Mac. The license ends early only when the server says it was refunded or disputed, or that
this Mac was released. Offline, or if the check fails for any other reason, it keeps working
through its paid period. A Mac on a trial is never checked.

## Crash reports

When the Mac or PC app crashes, it tells api.yottamod.com (Xavier, Dec 22 2026). On by default; Send crash
reports in Settings › Privacy & data turns it off, and discards any report still waiting. A report holds only:
the app (Mac or PC) and the part that stopped, the app version, the system version, the processor type, the kind of
error (such as TypeError or SIGABRT) with its short code, and up to 12 places in the code. A place is a function name
and line in YottaMod's own files or a system library; any other file reads "(outside)". The error's message, paths,
projects, chats, activity, account, license and device id are never in it. `packages/native/crash-reports.ts` builds
it from an allowlist and the server refuses anything else.

A report waits in a private folder (`~/Library/Caches/YottaMod/Crashes`, or `%LOCALAPPDATA%\YottaMod\crashes`) until the
app next runs, and is deleted once sent. On a Mac, YottaMod also reads macOS's own crash files for YottaMod
(`~/Library/Logs/DiagnosticReports`), takes the same few facts and leaves the files alone. The server counts the same
crash together, keeps no address with it, and deletes it 90 days after the last one. The editor extensions, CLI and
agent plugins send no crash reports.

## Optional public model pricing updates

While an interface is open, a default daily update may retrieve fixed public
pricing/catalog documents from the official OpenAI, Anthropic, Google and Cursor /
Grok Build documentation, the LiteLLM GitHub data file and OpenRouter Models API. Settings controls frequency, manual refresh and automatic opt-out;
the native licensing screen and free privacy controls can disable updates too.
No daemon or mandatory network connection is installed.

These bounded HTTPS GETs omit cookies, authentication, request bodies, app/device
identifiers and all local development, usage, spending, license and project data.
Public model-page requests come from the public index, not the user's observed
model list. Hosts see ordinary network metadata such as source IP. Responses are
untrusted input; deterministic parsers persist only allowlisted normalized public
facts in the canonical local database. Raw documents and errors are not saved as
activity. Offline snapshots remain usable and manual overrides are preserved.
See [catalog behavior and validation](docs/MODEL_CATALOG_0.6.0.md).
