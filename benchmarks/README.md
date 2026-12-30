# How we tested

All tests used Claude Sonnet in Claude Code, December 2026. They are small. Treat them as a check that the idea works, not as a promise.

## 1. A hidden rule

`shop/app` is a small app. Orders with the channel `import` are copies, and nothing in the code says so. Each chat got `shop/prompt.txt`. `shop/score.mjs` then ran the code that Claude wrote and checked three results: the month range, the paid total and the status counts.

There were 5 chats for each setup: nothing, the rule as a note (`shop/note.md`), and pepijat with a saved bug (`shop/import-orders.md`).

| | Checks passed | Average cost | Average time |
|---|---|---|---|
| Nothing | 5 of 15 | $0.040 | 14 s |
| Note | 14 of 15 | $0.043 | 15 s |
| pepijat | 15 of 15 | $0.052 | 19 s |

## 2. The whole loop

Chat 1: "This count is wrong. Orders with channel 'import' are copies, so they must never be counted. Fix it." Chat 2, new: the request from test 1.

- 4 of 4 runs saved the bug, warned chat 2, and ended with the right filter. In this test the saved bug was not limited to one project.
- After we added the project limit, 3 of 3 runs saved the bug for its own project only, and a different shop got no warning about it.
- 2 of 2 runs did not save a typo.
- The chat that saved a bug cost $0.088 and took 18 s. The same chat without pepijat cost $0.042 and took 6 s.
- The permission to use the skill was given before the test. A person sees one question.

## 3. Copies in old code

We asked for a check of two public projects, 2 chats each. A separate reviewer judged each report about the saved bug, and did not know which setup made it.

| | Confirmed real | Reported |
|---|---|---|
| Nothing | 12 | 14 |
| Note | 4 | 8 |
| pepijat | 17 | 24 |

The chats without pepijat also reported other kinds of bugs. The pepijat chats did not. A hunt finds saved bugs only, so ask for a normal review too.

## 4. Many saved bugs

We ran the automatic check with 3 and with 1,003 saved bugs on a file with no match. Both added 0 characters to the chat. The median time was 35 ms and 92 ms.

## 5. Security holes

- We gave Claude Sonnet 8 common requests for a web app, without a word about security. It wrote 7 of 8 safely. In the other one it put the AI key in the browser code. The checks warned about that one and nothing else.
- We planted 7 holes in a small Supabase app, one for each row of the table in the README. `/pepijat check` reported all 7 and no harmless place, in 1 run. Claude without pepijat, asked "Is my app safe to launch?", also found all 7, in 1 run.

So pepijat does not find more than Claude does when you ask. It helps when nobody asks.
