# Security

- One Python script does the work: `skills/pepijat/scripts/hunt.py`. It uses only the standard library and makes no network calls.
- It reads your code and never changes it. It writes only to `~/.pepijat/` (or `$PEPIJAT_HOME`).
- As a plugin, it runs after each file edit, message and reply with your user rights, like every Claude Code hook. To stop it, disable or uninstall the plugin in `/plugin`.
- Matching lines are shown to your AI agent, and labelled as data.
- A card from another person is input to your agent. Read it before you add it.
- Your own cards can describe private code. Check them before you share them.

To report a problem in private, use "Report a vulnerability" in the Security tab of this repo.
