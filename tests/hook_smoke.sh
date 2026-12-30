#!/usr/bin/env bash
# Runs the real hook command from hooks.json, the way Claude Code does, on a file that has a known bug.
set -eu
PY=$(command -v python3 || command -v python)
work=$(mktemp -d); mkdir "$work/shop"
"$PY" - "$work" <<'P'
import json, pathlib, sys
work = pathlib.Path(sys.argv[1]).resolve()
code = "const s = process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY\n"
f = work / "shop" / "pay.ts"; f.write_text(code)
event = {"hook_event_name": "PostToolUse", "session_id": "smoke", "tool_name": "Write", "cwd": str(f.parent),
         "tool_input": {"file_path": str(f), "content": code}, "tool_response": {"type": "create"}}
(work / "event.json").write_text(json.dumps(event))
hook = json.load(open("hooks/hooks.json"))["hooks"]["PostToolUse"][0]["hooks"][0]["command"]
(work / "hook.sh").write_bytes((hook + "\n").encode())
P
out=$(CLAUDE_PLUGIN_ROOT="$PWD" PEPIJAT_HOME="$work/home" bash "$work/hook.sh" < "$work/event.json")
echo "$out"
case "$out" in *"this edit may repeat a known bug"*NEXT_PUBLIC_*) echo "ok: the hook warned" ;; *) echo "FAILED: no warning"; exit 1 ;; esac
