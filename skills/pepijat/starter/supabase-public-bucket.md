---
id: supabase-public-bucket
title: Files in a public bucket open for anyone who has the link
scope: everywhere
files: sql
project_has: @supabase/
start: (?im)^[ \t]*insert\s+into\s+storage\.buckets\b(?=[^;]*\btrue\b)(?![^;]*'[\w-]*(?:avatar|logo|banner|icon|asset|public|product|thumbnail|cover)[\w-]*')
rank: (?i)passport|identity|payslip|receipt|invoice|contract|document|attachment
---

## Why it happens
A public bucket gives every file a link that works without signing in. The policies on it do not stop a download with the link.

## Real or harmless
- Does it hold private files, such as identity cards, payslips, receipts, contracts or chat attachments? Then it is real.
- Is it only for pictures that every visitor may see? Then it is harmless.

## Fix
Set the bucket to `public = false`, and open files with `createSignedUrl(path, 3600)`.

```bad
insert into storage.buckets (id, name, public)
values ('documents', 'documents', true);
```

```good
insert into storage.buckets (id, name, public)
values ('documents', 'documents', false);
```

```good
insert into storage.buckets (id, name, public) values ('avatars', 'avatars', true);
```
