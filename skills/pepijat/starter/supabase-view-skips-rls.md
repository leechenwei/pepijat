---
id: supabase-view-skips-rls
title: A Supabase view can skip row level security
scope: everywhere
files: sql
project_has: @supabase/
start: (?im)^[ \t]*create\s+(?:or\s+replace\s+)?view\s+(?!"?(?!public\b)\w+"?\.)(?![^;]*\bsecurity_invoker\b)
---

## Why it happens
By default, a Postgres view runs with the rights of its owner. The RLS of the tables under it does not apply, so the view can show rows of other users.

## Real or harmless
- Does the view read a table with private rows? Then it is real.
- Does another file set `security_invoker` on it, or revoke `anon` and `authenticated`? Then it is harmless.

## Fix
Write `create view <name> with (security_invoker = on) as ...`. For a view that exists: `alter view <name> set (security_invoker = on);`. It needs Postgres 15 or later.

```bad
create or replace view public.order_totals as
  select user_id, sum(amount) from orders group by user_id;
```

```good
create view order_totals with (security_invoker = on) as
  select user_id, sum(amount) from orders group by user_id;
```

```good
create view private.totals as select 1;
```
