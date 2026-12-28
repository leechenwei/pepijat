---
id: import-orders
title: Orders with channel 'import' are copies from the old system, so they must not be counted
files: js ts tsx
project_has: @supabase/
start: \.from\(\s*['"]orders['"]\s*\)
must: \.select\(
unless: channel|\.single\(|\.eq\(\s*['"]id['"]
---

## Why it happens
The old system was imported twice. The rows with channel 'import' repeat orders that are already in the table.

## Real or harmless
- Does the code count or add up orders? Then it is real.

## Fix
Add `.neq('channel', 'import')` to the query.

```bad
const { data } = await supabase.from('orders').select('amount').eq('status', 'paid')
```

```good
const { data } = await supabase.from('orders').select('amount').neq('channel', 'import')
```
