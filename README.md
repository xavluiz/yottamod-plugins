# YottaMod plugins

Your AI. Under control. These are the built YottaMod plugins for Claude Code and
Codex. They read the local YottaMod data on your computer and answer questions
about AI spend, usage, verified outcomes and unfinished work in the projects you
enroll. Nothing is sent to YottaMod. Learn more at [yottamod.com](https://yottamod.com/).

Both plugins need Node 24 or 26 and YottaMod's local data, which the free
YottaMod command line, editor extension or Mac app creates.

## Claude Code

```
/plugin marketplace add xavluiz/yottamod-plugins
/plugin install yottamod@yottamod
```

Start Claude Code in a project YottaMod tracks, then try `/yottamod:spend`. There is nothing
to configure.

## Codex

```
codex plugin marketplace add xavluiz/yottamod-plugins
```

Then install YottaMod from the plugin list and start a new chat. Its collection
hooks stay off until you trust them in Codex.

## License and privacy

Free to use under the [YottaMod free components license](LICENSE). See
[PRIVACY.md](PRIVACY.md) and [yottamod.com/privacy](https://yottamod.com/privacy/).
Support: [yottamod.com/support](https://yottamod.com/support/).

This repository is generated from YottaMod's private source for version 0.6.19.
