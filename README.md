# Keys

A local replica of the Keys research workspace UI (Input → Documents → Insights), with light structural tweaks.

## Run

```bash
export PATH="$HOME/.local/node/bin:$PATH"
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## What’s included

- **Input:** Files upload/drafts, Connections (SharePoint / Email / RSS), Web import
- **Documents:** Library, Knowledge Zones, Personas, Journeys
- **Insights:** Chat (mocked answers), News newspaper, Dashboard + signals

## Structural differences vs the original

- Soft gradient canvas behind the shell (instead of flat gray only)
- Chat recent-thread rail sits on the **right**
- DM Sans + Libre Baskerville instead of the default system stack
