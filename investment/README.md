# Investment Instructor

Investment Instructor is a beginner-friendly financial education website for learning about investments, insurance, and financial planning. It keeps the existing investment guides, calculator, insurance directory, and newsletter while adding optional account-based portfolio tracking, live market data, and an AI learning assistant.

## Features

- Investment options, educational articles, insurance guides, and an illustrative returns calculator.
- Firebase Authentication with email/password and Google sign-in.
- Protected personal portfolio with live Firebase Realtime Database create, read, update, and delete operations.
- Per-user database rules that restrict each account to its own portfolio data.
- Live top crypto-asset prices from CoinGecko's public REST API, with loading, error, empty, and retry states.
- Financial education chatbot powered by Google Gemini through LangChain; the API key remains server-side.
- Responsive Investment Instructor styling and Vercel-compatible Next.js App Router API routes.

## Technology

Next.js App Router, React, TypeScript/JavaScript, Firebase Authentication, Firebase Realtime Database, LangChain `@langchain/core` and `@langchain/google-genai`, CoinGecko public API, and Vercel.

## Requirements and local development

- Node.js 20.9 or later
- npm
- A Firebase project with Email/Password and Google providers enabled and Realtime Database created
- A Google AI Studio Gemini API key to use the chatbot

```bash
cd investment
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Before using account or chatbot features, populate `.env.local` as described below. Never commit `.env.local`.

## Firebase configuration

1. In Firebase Console, create or select a project and register a Web App.
2. Enable **Authentication → Sign-in method → Email/Password** and **Google**. Configure the authorized domains for local development and production.
3. Create a **Realtime Database** and copy its database URL.
4. Copy the web app configuration values to the `NEXT_PUBLIC_FIREBASE_*` entries in `.env.local`. These are Firebase client configuration values and are necessarily visible to the browser; do not put Firebase Admin credentials or service-account keys here.
5. In Realtime Database → Rules, publish the rules from `database.rules.json`. The rules deny access by default and permit only an authenticated user to access `/users/{their-auth-uid}/portfolio`. They validate the portfolio record fields. Do not use Firebase's open test-mode rules: the browser SDK relies on the deployed database rules for privacy. Before adding private data, verify that an unauthenticated read is denied.
6. Firebase may also require enabling the Google provider's OAuth consent configuration and adding your deployed domain to Authorized domains.

## Gemini configuration

Create a key in [Google AI Studio](https://aistudio.google.com/app/apikey) and set `GEMINI_API_KEY` in `.env.local`. `GEMINI_MODEL` defaults to `gemini-3.5-flash-lite`. These are server-only variables; do not prefix them with `NEXT_PUBLIC_`. The chatbot returns a clear configuration error when the key is absent.

## Environment variables

`.env.example` lists every required variable with placeholders. Set the Firebase web app values and database URL to enable auth/portfolio storage, and set `GEMINI_API_KEY` for AI chat. Market data uses CoinGecko's public endpoint and needs no API key.

## Scripts

```bash
npm run dev       # local development server
npm run build     # production build
npm start         # serve the production build
```

## Deploy to Vercel

1. Import the existing GitHub repository into Vercel and set the Root Directory to `investment`.
2. Add all Firebase `NEXT_PUBLIC_FIREBASE_*` values and server-only `GEMINI_API_KEY` (and optionally `GEMINI_MODEL`) to the Vercel Production, Preview, and Development environment scopes as appropriate.
3. Add the production and preview domains to Firebase Authentication's Authorized domains, and publish `database.rules.json` to the Realtime Database.
4. Deploy and verify `/`, `/auth/login`, `/auth/register`, `/portfolio`, `/api/market`, and `/api/chat`. Never add secrets to Git or browser-visible variables.

## Financial education notice

Market prices and educational materials are not personalized investment advice. Investments can lose value; past performance does not guarantee future returns. The assistant does not provide certified financial advice or guarantee returns.
