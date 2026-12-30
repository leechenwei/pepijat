---
id: supabase-rls-turned-off
title: Row level security is turned off for a table
scope: everywhere
files: sql
project_has: @supabase/
start: (?im)^[ \t]*alter\s+table\b[^;]*\bdisable\s+row\s+level\s+security
---

## Why it happens
It is a quick way to make a permission error go away. After it, the policies of the table do nothing.

## Real or harmless
- Does a later migration turn it on again? Then it is harmless.
- Are `anon` and `authenticated` revoked on the table? Then the API cannot reach it.

## Fix
Turn it on again with `enable row level security`, and add the policy that was missing.

```bad
alter table public.notes disable row level security;
```

```good
alter table public.notes enable row level security;
```

```good
-- alter table notes disable row level security;
```
