Farcaster Punks — UI (Arbitrum-minis style)

Contents: React + Vite + Tailwind project ready for GitHub & Vercel deploy.

Instructions:
1. Install deps: npm install
2. Run locally: npm run dev
3. Build: npm run build
4. Deploy to Vercel: set Root Directory to project root (or frontend if using subfolder),
   Build Command: npm run build, Output Directory: dist
5. Add Vercel environment variables from .env.example (use Vercel UI to set VITE_* vars).

Background image included: yes

Notes:
- No private keys included. This is public-mint only and calls SeaDrop.mintPublic from users' wallets.
- Edit styles in src/index.css and tailwind.config.cjs as needed.
