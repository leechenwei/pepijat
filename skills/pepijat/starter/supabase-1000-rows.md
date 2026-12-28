---
id: supabase-1000-rows
title: Supabase returns only 1,000 rows and gives no error
scope: everywhere
files: ts tsx js jsx mjs mts cjs cts vue svelte astro
project_has: @supabase/
start: \.from\(\s*(?:['"`][\w.]+['"`]|[A-Za-z_$][\w$.]*)\s*\)
must: \.select\(
unless: \.limit\(\s*(?:\d{1,3}\b|1000\b|[A-Za-z_$])|\.range\((?!\s*0\s*,\s*\d{4,}\s*\))|\.(?:single|maybeSingle|csv)\(|\)\s*\.(?:insert|update|upsert|delete)\(|head:\s*true|\.eq\(\s*['"]id['"]
unless_later: \s*=\s*(?:await\s+)?\w+\s*\.(?:range|limit|single|maybeSingle)\(|\s*\.(?:range|limit|single|maybeSingle)\(
unless_before: fetchAll
rank: \.reduce\(|\.length\b|\+=|\+\+
---

## Why it happens
A Supabase project returns at most 1,000 rows per request by default. The rest is dropped with no error, so totals and counts are too low.

## Real or harmless
- Can this table pass 1,000 rows after the filters? Orders, payments, logs and messages can. Roles, settings and categories do not.
- Does the code count, add up, or look for a missing item in the result? Then the answer is wrong. A plain list only looks short.
- Is the filter narrow, such as one order or one day? Then it is harmless.

## Fix
Count with `{ count: 'exact', head: true }`. Add up in the database with a view or function. A larger `.limit()` does not help, because the project limit still applies. If you need every row, read pages with `.range()` and a stable `.order()`.

```bad
const { data } = await supabase
  .from('orders')
  .select('amount')
  .eq('status', 'paid')
const total = data.reduce((s, o) => s + o.amount, 0)
```

```good
const { count } = await supabase.from('orders').select('*', { count: 'exact', head: true })
```

```good
const { data } = await supabase
  .from('orders')
  .select('amount')
  .order('id')
  .range(from, from + 999)
```

```bad
const { data } = await supabase.from('orders').select('amount').limit(5000)
```

```bad
const { data } = await supabase.from('orders') // the shop's orders
  .select('amount')
const x = 1
```

```bad
const { data } = await db.from(TABLE).select('amount')
```

```good
// const { data } = await supabase.from('orders').select('amount')
```

```good
let query = supabase.from('orders').select('*')
if (status) query = query.eq('status', status)
query = query.range(0, 99)
```

```good
const ids = Array.from(items)
```

```good
await supabase.from('orders').delete().eq('status', 'draft').select('id')
```
