# KrishiHaat (client)

Farm-to-home harvest pre-order platform. Verified farmer groups sell an upcoming harvest directly to city buyers.

## Live URL and test accounts
- Live URL: TODO

| Role | Email | Password |
|---|---|---|
| Admin | admin@krishihaat.test | admin123 |
| Operator (verified) | barind@krishihaat.test | barind123 |
| Operator (pending) | pending@krishihaat.test | pending123 |
| Buyer 1 to 5 | buyer1@krishihaat.test to buyer5@krishihaat.test | buyer123 |

## Key features
- Browse, search, filter, sort and paginate open harvest batches
- Pre-order in kilograms and pay with SSLCommerz (sandbox)
- Buyer, operator and admin dashboards
- Harvest Assistant: a Gemini chatbot that answers buyers from live crop and batch data (runs through the server)

## Packages
next, react, react-dom, better-auth, framer-motion, lucide-react, react-hook-form, @hookform/resolvers, zod, recharts, sonner, tailwindcss, typescript

## Run locally
1. `npm install`
2. Copy `.env.local.example` to `.env.local` and set `NEXT_PUBLIC_API_BASE_URL`
3. `npm run dev`
