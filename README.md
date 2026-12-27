# FixIt Home Repair

A phone-first web app for home repairs. Take a photo or describe what's broken, get an AI diagnosis, and keep the repair, tools, supplies, and receipts in one place.

**Try it:** https://fixithomepro.netlify.app (works without a key, using sample data and a demo diagnosis)

![Home, My Tools, and Shopping List screens](docs/screenshots.png)

## What it does

- **Diagnose:** likely cause, urgency, difficulty, and a DIY vs. pro cost estimate from a photo or description
- **Fix:** step-by-step repair guide for each job
- **Shop:** one list of the supplies and missing tools across all open repairs
- **My Tools:** photograph a tool and the app names it and adds it to your inventory
- **Receipts:** track what you spent, by repair
- Installs to your home screen, and saved data opens offline

## Your API key

FixIt has no server and no account. Tap **Set AI Key** and paste your own key from one of these:

| Provider | Get a key |
| --- | --- |
| Claude (default) | https://console.anthropic.com |
| OpenAI | https://platform.openai.com/api-keys |
| Google Gemini | https://aistudio.google.com/apikey |

The key is saved in your browser's local storage and sent only to the provider you pick. Anyone with access to your unlocked browser can read it, so use a separate key with a low spending limit.

Repairs, tools, and receipts also stay in that browser. Clearing its site data deletes them.

## Run it yourself

There is nothing to build or install:

```
git clone https://github.com/Arrowservco/fixit-home-repair.git
cd fixit-home-repair
python3 -m http.server 8000
```

Open http://localhost:8000, or put the folder on any static host. `netlify.toml` is included for Netlify.

## Where things are

- `index.html`: the whole app (HTML, CSS, JavaScript)
- `AI_PROVIDERS` in `index.html`: model names for each provider
- `AI_SYSTEM` in `index.html`: the diagnosis prompt
- `sw.js`: offline cache. Change the `CACHE` name when you change any other file.

The JavaScript was restored from a minified build, so many local variables have one-letter names.

## Safety

AI diagnoses can be wrong. Treat them as a starting point, and call a licensed pro for gas, electrical panels, structural work, and garage door springs.

## License

App code: [MIT](LICENSE). Not covered by it:

- Sample photos in `img/`: Creative Commons, credited in [credits.html](credits.html)
- [Lucide](https://lucide.dev) icons: [ISC](vendor/LUCIDE-LICENSE.txt)
- [Geist](https://vercel.com/font) fonts: [SIL Open Font License](vendor/geist/LICENSE.txt)

Built with Claude.
