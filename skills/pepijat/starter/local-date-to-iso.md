---
id: local-date-to-iso
title: A local date turned into text with toISOString becomes the day before
scope: everywhere
files: ts tsx js jsx mjs mts cjs cts vue svelte astro
start: new Date\((?=[^()]*(?:\((?:[^()]|\([^()]*\))*\)[^()]*)*,)|\b(?:startOf|endOf)(?:Day|Week|Month|Quarter|Year)\(|\b[A-Za-z_$][\w$]*\.setHours\(\s*0\s*,\s*0
must: \??\.toISOString\(\)\s*(?:\.(?:slice|substring|substr)\(\s*0\s*,|\.split\(\s*['"]T['"]\s*\)(?!\s*\[1\]))
later: \??\.toISOString\(\)\s*(?:\.(?:slice|substring|substr)\(\s*0\s*,|\.split\(\s*['"]T['"]\s*\)(?!\s*\[1\]))
rank: gte|lte|month|Month|first|start
---

## Why it happens
`new Date(2026, 0, 1)` is midnight in local time. `toISOString()` converts it to UTC. East of UTC, such as Malaysia (UTC+8), that is still the day before: `2025-12-31`.

## Real or harmless
- Where does it run? In a browser in Malaysia it is wrong every time. On a server set to UTC, such as Vercel, this line is right, but "today" is still wrong from 00:00 to 08:00 Malaysia time.
- Is the text used to filter, group or save by day or month? Then one day is added or lost.

## Fix
Build the text from local parts: `format(d, 'yyyy-MM-dd')` from date-fns, or `d.toLocaleDateString('en-CA', { timeZone: 'Asia/Kuala_Lumpur' })`. With `Date.UTC(y, m, 1)`, `toISOString()` is safe.

```bad
const first = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().slice(0, 10)
```

```bad
const end = new Date(y, m + 1, 0).toISOString().split('T')[0]
```

```bad
const start = new Date(year, month - 1, 1)
const end = new Date(year, month, 0)
rows.gte('day', start.toISOString().slice(0, 10)).lte('day', end.toISOString().slice(0, 10))
```

```good
const start = new Date(year, month, 1)
const label = format(start, 'yyyy-MM-dd')
const stamp = other.toISOString().slice(0, 10)
```

```good
const first = new Date(Date.UTC(y, m, 1)).toISOString().slice(0, 10)
```

```good
const stamp = new Date().toISOString()
```

```bad
const first = startOfMonth(now).toISOString().slice(0, 10)
```

```bad
const today = new Date()
today.setHours(0, 0, 0, 0)
const day = today.toISOString().split('T')[0]
```

```good
const time = new Date(y, m, 1).toISOString().split('T')[1]
```
