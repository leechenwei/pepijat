# How to write a card

Save the card with `HUNT save`. Use made-up names, never client names, data or keys.

## Header

Patterns are Python regular expressions, on one line, without quotes around them.

| Field | Needed | Meaning |
|---|---|---|
| `id`, `title` | yes | A short id, and one plain sentence that says what goes wrong |
| `scope` | yes | `project`: a rule or trap of this project only, such as a business rule or its own tables. The script then limits the card to this project. `everywhere`: a trap in a public library, API or language that any project can have. When in doubt, use `project` |
| `files` | yes | File endings to search, such as `ts tsx js` |
| `start` | yes | Where the risky statement begins |
| `must` | no | The statement must also contain this |
| `unless` | no | Skip the statement if it contains this. Match only the exact fix |
| `unless_before` | no | Skip if this is in the 160 characters before the statement |
| `later` | no | The value was stored in a variable first: what comes right after the variable name when it is misused |
| `unless_later` | no | Skip if the stored variable is made safe later. Same form as `later` |
| `rank` | no | Mark the match "strong" if this is close by, such as code that adds up a total |
| `project_has` | no | Search only projects whose dependency file contains this text, such as `@supabase/` |
| `only_in` | no | Search only paths that contain this text. `scope: project` fills it in |

A statement includes its chained lines, and comments are skipped.

## Body

- `## Why it happens`: two or three sentences.
- `## Real or harmless`: the most important part. Write the questions that separate a real case from a false alarm.
- `## Fix`: short. The automatic check sends it to Claude with the warning.
- Examples in ```` ```bad ```` and ```` ```good ```` blocks. `HUNT test` checks them.
  - `bad`: the code before the fix, reduced. Add one block for each other way to write the same bug, and one near-fix that is still wrong.
  - `good`: the exact fix, and at least one harmless use that looks similar.

A card that warns too often is worse than no card. If most matches in a hunt are harmless, make the pattern narrower.
