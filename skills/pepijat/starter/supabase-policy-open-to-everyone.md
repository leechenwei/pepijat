---
id: supabase-policy-open-to-everyone
title: A Supabase policy with "true" lets people change rows that are not theirs
scope: everywhere
files: sql
project_has: @supabase/
start: (?im)^[ \t]*create\s+policy\b(?![^;]*\bto\s+"?(?:service_role|postgres)\b)(?![^;]*\bfor\s+select\b)(?=[^;]*\b(?:using|check)\s*\(\s*true\s*\))
rank: (?i)\bto\s+(?:anon|public)\b
---

## Why it happens
`using (true)` or `with check (true)` allows every row. It is often added to make a "violates row-level security policy" error go away.

## Real or harmless
- Which role? With no `to`, or `to anon`, anyone on the internet can do it. With `to authenticated`, anyone who signs up can do it.
- Is the name "service role" but there is no `to service_role`? Then it is open to everyone. The service role does not need a policy.
- Is it a public form that only inserts, such as a contact form? Then it can be intended. Ask the user.
- Does a later migration drop this policy? Then it is harmless.

## Fix
Limit it to the owner: `to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)`. For a shared team table, check the membership of the user.

```bad
create policy "save notes" on public.notes for insert with check (true);
```

```bad
CREATE POLICY "Service role full access" ON notes
  FOR ALL
  USING (true);
```

```bad
create policy p on notes to authenticated using ( true ) with check ( true );
```

```good
create policy "own" on notes for insert to authenticated
  with check ((select auth.uid()) = user_id);
```

```good
create policy "read" on posts for select using (true);
```

```good
create policy "svc" on notes for all to service_role using (true);
```
