# Contributing

Bug reports, ideas and pull requests are welcome.

## Share a bug that AI keeps writing

The easy way is [this form](https://github.com/leechenwei/pepijat/issues/new?template=share-a-bug.yml). Show the bad code, the good code, and what went wrong.

To add it yourself:

1. Copy a file in [`skills/pepijat/starter/`](skills/pepijat/starter) and change it. [`card.md`](skills/pepijat/references/card.md) explains each field.
2. Add at least two `bad` examples and two `good` examples.
3. Run the checks below.
4. Open a pull request. Say where you met the bug.

A bug fits here if it can happen in **any** project that uses the same tool, gives no clear error, and is not already caught by the type checker or a linter. A rule of one business belongs in your own `~/.pepijat/`, not here.

## Change the script

`hunt.py` uses only the Python standard library, works on Python 3.9, and makes no network calls. Please keep it that way. Add a test for each fix.

## Run the checks

```
python3 skills/pepijat/scripts/hunt.py test
python3 -m unittest discover -s tests
```

GitHub runs the tests on Linux, macOS and Windows.

## Before you post

Issues and pull requests are public. Remove company names, customer data and keys. Do not copy files from `~/.pepijat/` without reading them first.

For a security problem, follow [SECURITY.md](SECURITY.md).
