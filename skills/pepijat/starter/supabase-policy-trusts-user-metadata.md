---
id: supabase-policy-trusts-user-metadata
title: A policy trusts user_metadata, which each user can change
scope: everywhere
files: sql
project_has: @supabase/
start: (?im)^[ \t]*create\s+policy\b(?=[^;]*\b(?:raw_)?user_meta_?data\b)
---

## Why it happens
A signed-in user can edit their own `user_metadata` from the browser. A policy that reads a role or a team id from it lets them choose their own.

## Real or harmless
- Does the value decide access, such as a role, a plan or a tenant id? Then it is real.

## Fix
Read the value from `app_metadata`, which only the server can change, or from a table that users cannot write.

```bad
create policy "team" on orders for select using (
  tenant_id = (auth.jwt() -> 'user_metadata' ->> 'tenant_id')::uuid
);
```

```good
create policy "team" on orders for select using (
  tenant_id = (auth.jwt() -> 'app_metadata' ->> 'tenant_id')::uuid
);
```
