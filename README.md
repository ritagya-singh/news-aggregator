## Newsly — News Aggregator

React (Vite) + Node/Express + MongoDB.

## Setup
1. `cd server && cp .env.example .env` and fill in `MONGO_URI` and `GNEWS_API_KEY`
2. `cd server && npm install && npm run dev` (API on :5000)
3. `cd client && npm install && npm run dev` (UI on :5173)

## Architecture
- `server/src/services/news.service.js` — aggregation pipeline: fetch, normalize to one card model, cache, mock fallback
- `server/src/services/nlp.service.js` — simulated Artificial Intelligence: 3-bullet summarizer, article Q&A, sentiment, reading time
- `server/src/models` — Bookmark and History (per-user, keyed by anonymous `x-user-id`)
- `client/src/hooks/useInfiniteFeed.js` — IntersectionObserver-driven infinite scroll

## Extra features
1. "Ask about this article" mini-chatbot (`POST /api/ai/ask`)
2. Sentiment chip and reading time on every card (computed server-side)
