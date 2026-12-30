<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png" />
    <img src="assets/banner-light.png" alt="pepijat: fix a bug once, find it everywhere else" width="100%" />
  </picture>
</p>

<p align="center"><i>pepijat (peh-pee-jat): Malay for "bug".</i></p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-24292f?style=flat" alt="MIT License" /></a>
  &nbsp;
  <a href="https://github.com/leechenwei/pepijat/actions/workflows/test.yml"><img src="https://github.com/leechenwei/pepijat/actions/workflows/test.yml/badge.svg" alt="Tests" /></a>
  &nbsp;
  <a href="https://agentskills.io"><img src="https://img.shields.io/badge/Agent_Skills-compatible-24292f?style=flat" alt="Agent Skills compatible" /></a>
</p>

You fix a bug. Next week, your AI writes it again in another project.

**pepijat** remembers the bug, finds its copies in all your projects, and warns Claude the moment it writes the bug again.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/demo-dark.png" />
    <img src="assets/demo-light.png" alt="The same request, twice. Without pepijat, the total is RM 33,000, because imported orders are counted twice. With pepijat, Claude gets a warning, adds one filter, and the total is RM 30,000." width="100%" />
  </picture>
</p>

## It learns from your own bugs

You prompt as usual. There is no list to write.

1. **You:** "The total is wrong. Imported orders are counted twice."
2. **Claude** fixes it.
3. **pepijat** saves the bug by itself, on your computer.
4. **Next week, in a new chat,** Claude writes the same bug. pepijat warns it, and Claude fixes it in the same reply.

The more you fix, the more it knows about your projects. It also comes with a few [common bugs and security holes](#security-holes-it-already-knows), so it can catch something before you save your first one.

## How it works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/how-dark.png" />
    <img src="assets/how-light.png" alt="1. You report a bug, Claude fixes it, and pepijat saves it. 2. pepijat checks every file Claude edits, in the background. 3. If the bug is back, pepijat tells Claude. 4. Claude fixes it in the same reply." width="100%" />
  </picture>
</p>

- **It saves by itself.** When you report a bug and Claude fixes it, Claude decides if the bug can come back, and saves it. It skips typos and one-offs. To undo, say `/pepijat forget <id>`.
- **It checks by itself.** A small script runs after each edit that Claude makes. It takes about 0.04 seconds.
- **A rule of one project stays in that project.** Only traps that any project can have, such as a library limit, are checked everywhere.
- **It talks to Claude, not to you.** You do not have to read or click anything.
- **It never edits your code.** Claude decides if the match is real, and fixes it.
- **It checks what Claude writes, not what you type by hand.** For your own code, or old code, run `/pepijat check`.

## Install

In Claude Code, send these two lines, one at a time:

```
/plugin marketplace add leechenwei/pepijat
```

```
/plugin install pepijat@pepijat
```

If it asks where to install, choose **Install for you (user scope)**. That is all.

The first time it saves a bug, Claude Code asks for permission. Choose yes. If you say no, nothing is saved. No account, no API key.

### Does it work on my computer?

| | Automatic check | You need |
|---|---|---|
| **Mac** (MacBook, iMac, Mac mini) | Yes | Python 3.9 or later |
| **Windows** | Yes | Python 3.9 or later, and [Git for Windows](https://git-scm.com/downloads/win) |
| **Linux** | Yes | Python 3.9 or later |

To see if you have Python, run `python3 --version` in your terminal (on Windows, `python --version`).

We tested full Claude Code chats on a Mac. On Windows and Linux, GitHub runs the script and the automatic check on every change. If something fails on your computer, please [tell us](https://github.com/leechenwei/pepijat/issues/new/choose).

<details>
<summary>Other ways to install</summary>

One line in your terminal, outside the chat (Claude Code 2.1.292 or later):

```
claude plugin install pepijat --marketplace leechenwei/pepijat
```

Codex, Cursor and other agents get the skill without the automatic check:

```
npx skills add leechenwei/pepijat
```

</details>

## Use

| Say | What happens |
|---|---|
| `/pepijat` | Saves the bug you just fixed, if it was not saved by itself |
| `/pepijat all` | Finds its copies in all your projects |
| `/pepijat check` | Checks this project against every bug you saved |
| `/pepijat stats` | Shows what it caught |
| `/pepijat forget <id>` | Stops using a saved bug |

You never write a search pattern. Claude writes it, and the script refuses it unless it finds the bug in your old code and not in the fix.

## Security holes it already knows

You do not have to know what to ask. From day one, pepijat warns Claude when an edit adds one of these:

| Hole | What can happen |
|---|---|
| Secret or AI key in a `NEXT_PUBLIC_` or `VITE_` variable | Every visitor can copy the key |
| Supabase table without row level security | Anyone with the public key may read it |
| Row level security turned off to fix an error | The rules of the table do nothing |
| Policy with `true` | People change rows that are not theirs |
| Policy that trusts `user_metadata` | Users can give themselves a role |
| View that skips row level security | It shows rows of other users |
| Private files in a public bucket | Anyone with the link can open them |

Is your app already built? Run `/pepijat check` before you launch. It reads your files, not your live database, so also open **Security Advisor** in the Supabase dashboard.

**This does not make an app secure.** It knows the holes in this table, and there are many others. Before you launch, also ask Claude: "Is my app safe to launch? Check it for security problems."

## Numbers

**Does it stop a repeated bug?** A small shop app has a rule that the code does not show. Claude Sonnet got the same request 5 times for each setup, and we ran the code that it wrote.

| | Checks passed | Cost per chat |
|---|---|---|
| Nothing | 5 of 15 | $0.040 |
| The rule in `CLAUDE.md` | 14 of 15 | $0.043 |
| pepijat | **15 of 15** | $0.052 |

A note in `CLAUDE.md` works almost as well for one rule. But you must write it yourself, in each project, and Claude reads it in every chat.

**Does the whole loop work without you?** We told Claude about a bug in one chat, then asked for a new feature in a new chat. In 4 of 4 runs, pepijat saved the bug, warned the new chat, and Claude added the fix. It skipped a typo in 2 of 2 runs.

These are small tests. [How we tested](benchmarks/README.md).

## FAQ

**Does it use more tokens when I have many saved bugs?**
No. Claude does not read your saved bugs. A script on your computer compares them with the edited file, and only a match goes into the chat.

| Saved bugs | Added to the chat when nothing matches | Time per edit |
|---|---|---|
| 3 | 0 characters | 0.04 s |
| 1,003 | 0 characters | 0.09 s |

**Then what does cost tokens?**
- Saving a bug: about $0.05 and 12 seconds, one time for each bug.
- A warning: a few lines, only when an edit matches.
- After a reported bug that is not worth saving: one short extra reply.
- The skill's description: about 350 characters in each chat, like every skill.

**What if a warning is wrong?**
Claude marks it harmless, and that place never warns again. A saved bug that is nearly always harmless goes quiet by itself.

**Why not only use `CLAUDE.md` or memory?**
Use them too. They are text that Claude must read and remember. pepijat checks the code after it is written, and can search projects that you wrote long ago.

## What it does not do

- **It does not save tokens.** It saves you from the same bug twice.
- **It is not a code review.** `/pepijat check` finds only the bugs you saved.
- **It does not replace tests.** It matches text, so it can miss a bug that is written in another way, and some matches are harmless.
- **It is not a security audit.** Strong models already avoid most of the common holes in new code. The bugs that only your project has are where pepijat helps most.

## Privacy

Everything stays in `~/.pepijat/` on your computer. The script makes no network calls and never changes your code. It is [one Python file](skills/pepijat/scripts/hunt.py) that you can read. More in [SECURITY.md](SECURITY.md).

## Feedback and pull requests

Both are welcome, small ones too.

- **Something broke, or a warning was wrong?** [Open an issue](https://github.com/leechenwei/pepijat/issues/new/choose).
- **Do you know a bug that AI keeps writing?** [Share it](https://github.com/leechenwei/pepijat/issues/new?template=share-a-bug.yml). You do not have to write any code.
- **Want to add it yourself?** Open a pull request. [CONTRIBUTING.md](CONTRIBUTING.md) shows how.

Please remove company names, customer data and keys first. Issues and pull requests are public.

## License

[MIT](LICENSE)
