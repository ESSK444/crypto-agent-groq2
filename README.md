# CryptoAgent v3 — Scalable Architecture

AI-powered crypto market analysis with clean layer separation.

---

## Architecture

The project is split into four independent layers. Each layer has a single responsibility and communicates only with adjacent layers through explicit interfaces.

```
┌─────────────────────────────────────────────────────────────────┐
│  FRONTEND LAYER  (src/)                                         │
│                                                                 │
│  App.js                  ← thin shell, wires hook to layout     │
│  hooks/useChat.js        ← all chat state + send logic          │
│  lib/api/agentClient.js  ← only file that calls fetch()         │
│  lib/formatters.js       ← pure number/string formatters        │
│  constants/index.js      ← all config, labels, theme values     │
│                                                                 │
│  components/                                                    │
│    layout/   Sidebar · RightPanel                               │
│    chat/     ChatArea · ChatMessage · ChatInput                  │
│              AnalysisBlock · VerdictBadge · NewsSignals          │
│    dashboard/ PriceCard · MacroCard · NewsFeed                  │
│              SentimentPanel · Sparkline                         │
│    ui/       Tag · Dot · Card · Spinner · Skeleton · etc.       │
└──────────────────────────┬──────────────────────────────────────┘
                           │  POST /api/agent
┌──────────────────────────▼──────────────────────────────────────┐
│  API LAYER  (netlify/functions/)                                 │
│                                                                 │
│  agent.js          ← 30-line handler: parse → fetch → analyse  │
│  lib/http.js       ← CORS headers, ok(), error(), parseBody()  │
└──────────┬─────────────────────────┬───────────────────────────┘
           │                         │
┌──────────▼──────────┐   ┌──────────▼──────────────────────────┐
│  DATA LAYER         │   │  ANALYSIS LAYER                      │
│                     │   │                                      │
│  data/index.js      │   │  analysis/index.js  ← pipeline       │
│  data/prices.js     │   │  analysis/sentiment.js ← scoring     │
│  data/news.js       │   │  analysis/prompt.js    ← builders    │
│  data/macro.js      │   │  analysis/claude.js    ← AI client   │
│  data/fearGreed.js  │   │                                      │
└─────────────────────┘   └──────────────────────────────────────┘
```

---

## Layer Responsibilities

### Data Layer (`netlify/functions/lib/data/`)
- One file per external source. Each exports a single `fetch*()` function.
- `index.js` fires all sources in parallel and returns a `MarketData` object.
- Adding a new source = new file + one line in `index.js`. Zero changes elsewhere.
- Each source fails independently (try/catch) — partial data is always returned.

| File | Source | Key |
|------|--------|-----|
| `prices.js`    | CoinGecko `/simple/price` | No key |
| `news.js`      | CoinGecko `/news`         | No key |
| `macro.js`     | Yahoo Finance chart API   | No key |
| `fearGreed.js` | alternative.me/fng        | No key |

### Analysis Layer (`netlify/functions/lib/analysis/`)
- `sentiment.js` — deterministic signal scoring (`-5` to `+5`). Pure functions, no I/O.
- `prompt.js` — system prompt constant + `buildContextBlock()`. Zero API calls.
- `claude.js` — Anthropic API client. Knows nothing about data fetching or routing.
- `index.js` — `runAnalysis()` wires the three steps in sequence.

### API Layer (`netlify/functions/`)
- `agent.js` is 30 lines. It parses, delegates, and responds. No business logic.
- `lib/http.js` provides `ok()`, `error()`, `requireMethod()`, `parseBody()` — shared across all future endpoints.

### Frontend Layer (`src/`)
- `constants/` — single source of truth for API endpoint, verdict config, prompts, colors.
- `lib/formatters.js` — pure `fmt.*` functions. No dependencies.
- `lib/api/agentClient.js` — the **only** file that calls `fetch()`. Returns typed data.
- `hooks/useChat.js` — owns the complete chat state. Components receive data via props.
- `components/ui/` — atomic primitives reused everywhere (`Tag`, `Card`, `Dot`, etc.).
- `components/dashboard/` — stateless data-display components.
- `components/chat/` — conversation UI components.
- `components/layout/` — panel shells (`Sidebar`, `RightPanel`).
- `App.js` — mounts layout, passes hook output to panels. ~30 lines.

---

## How to Extend

### Add a new data source (e.g. Binance order book)
1. Create `netlify/functions/lib/data/orderbook.js` with `fetchOrderBook()`
2. Add one line to `netlify/functions/lib/data/index.js`
3. Add the field to `buildContextBlock()` in `analysis/prompt.js`

### Add a new API endpoint (e.g. `/api/prices`)
1. Create `netlify/functions/prices.js`
2. Import from `lib/data/prices.js` + `lib/http.js`
3. Add redirect to `netlify.toml`

### Add a new frontend panel
1. Create component in `components/dashboard/` or `components/layout/`
2. Import `latestData` slice from App via props
3. No hooks, no fetch calls — just display logic

---

## Setup & Deployment

```bash
# Install
npm install

# Environment variable (Netlify dashboard or .env.local)
ANTHROPIC_API_KEY=sk-ant-...

# Local development
npm install -g netlify-cli
netlify dev

# Deploy
netlify deploy --prod
```

---

## Project Structure

```
crypto-agent-v3/
├── netlify/
│   └── functions/
│       ├── agent.js                  ← API handler
│       └── lib/
│           ├── data/
│           │   ├── index.js          ← parallel aggregator
│           │   ├── prices.js
│           │   ├── news.js
│           │   ├── macro.js
│           │   └── fearGreed.js
│           ├── analysis/
│           │   ├── index.js          ← pipeline orchestrator
│           │   ├── sentiment.js      ← signal scoring
│           │   ├── prompt.js         ← context builder
│           │   └── claude.js         ← AI client
│           └── http.js               ← shared HTTP utilities
│
├── src/
│   ├── App.js                        ← shell (~30 lines)
│   ├── index.js
│   ├── index.css
│   ├── constants/index.js            ← all config
│   ├── lib/
│   │   ├── formatters.js             ← pure formatters
│   │   └── api/agentClient.js        ← fetch wrapper
│   ├── hooks/
│   │   └── useChat.js                ← chat state
│   └── components/
│       ├── ui/index.js               ← atomic primitives
│       ├── dashboard/
│       │   ├── PriceCard.js
│       │   ├── MacroCard.js
│       │   ├── NewsFeed.js
│       │   ├── SentimentPanel.js
│       │   └── Sparkline.js
│       ├── chat/
│       │   ├── ChatArea.js
│       │   ├── ChatMessage.js
│       │   ├── ChatInput.js
│       │   ├── AnalysisBlock.js
│       │   ├── VerdictBadge.js
│       │   └── NewsSignals.js
│       └── layout/
│           ├── Sidebar.js
│           └── RightPanel.js
│
├── public/index.html
├── package.json
├── netlify.toml
└── README.md
```
