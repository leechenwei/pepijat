---
id: supabase-table-without-rls
title: A Supabase table without row level security can be read by anyone with the public key
scope: everywhere
files: sql
project_has: @supabase/
start: (?im)^[ \t]*create\s+table\s+(?:if\s+not\s+exists\s+)?(?:"?public"?\.)?"?(?!public\b)(\w+)"?\s*\((?![\s\S]*\balter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?(?:"?public"?\.)?"?\1"?\s+(?:enable|force)\s+row\s+level)
---

## Why it happens
The app sends the public key to every browser. Without row level security (RLS), a table in the `public` schema can be open to anyone who has that key.

## Real or harmless
- Does another SQL file turn RLS on for this table? Search all migrations for its name first, also for a loop that turns it on for every table. Then it is harmless.
- Are `anon` and `authenticated` revoked on it? Then the API cannot reach it.
- The files can differ from the live database. Tell the user to confirm in the Supabase dashboard, under Security Advisor.

## Fix
Add `alter table public.<name> enable row level security;`, then a policy for each action, such as `using ((select auth.uid()) = user_id)`. With RLS on and no policy, the app gets no rows.

```bad
create table public.notes (
  id uuid primary key,
  user_id uuid
);
```

```bad
CREATE TABLE IF NOT EXISTS notes (id uuid);
alter table public.other enable row level security;
```

```good
create table public.notes (
  id uuid primary key
);
alter table public.notes enable row level security;
```

```good
create table private.jobs (id uuid);
```

```good
-- create table notes (id uuid);
```
