---
id: public-secret-env
title: A secret in a NEXT_PUBLIC_ or VITE_ variable is sent to every browser
scope: everywhere
files: ts tsx js jsx mjs
start: \b(?:process\.env\.|process\.env\[['"]|import\.meta\.env\.)(?:NEXT_PUBLIC|VITE|REACT_APP|EXPO_PUBLIC)_\w*(?:SECRET|SERVICE_ROLE|SERVICE_KEY|PRIVATE_KEY|DB_PASSWORD|(?:OPENAI|ANTHROPIC|CLAUDE|GEMINI|DEEPSEEK|GROQ|MISTRAL|OPENROUTER|REPLICATE|ELEVENLABS|RESEND|SENDGRID|TWILIO)_(?:API_|AUTH_)?(?:KEY|TOKEN))\w*
---

## Why it happens
The build copies every `NEXT_PUBLIC_`, `VITE_`, `REACT_APP_` and `EXPO_PUBLIC_` value into the JavaScript that the browser downloads. Anyone can read it.

## Real or harmless
- Is it a real secret, such as a service role key or a paid API key? Then it is public now.
- Is it public by design, such as a publishable key? Then it is harmless.
- A server file that reads it still has the wrong name. Any client file that reads it ships it.

## Fix
Remove the prefix, use the value only on the server, and make a new key. The old key is already public.

```bad
const admin = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY!)
```

```bad
const openai = new OpenAI({ apiKey: import.meta.env.VITE_OPENAI_API_KEY, dangerouslyAllowBrowser: true })
```

```bad
const s = process.env['NEXT_PUBLIC_STRIPE_SECRET_KEY']
```

```good
const s = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
```

```good
const s = process.env.SUPABASE_SERVICE_ROLE_KEY
```

```good
const k = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
```

```bad
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY })
```
