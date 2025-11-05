Farcaster Punks — Final Deploy Package
Domain configured: https://farcaster-punks-mint-6krc.vercel.app/

Contents:
- Full frontend (React + Vite + Tailwind): index.html, src/, assets/
- miniapp.json (manifest) at project root
- .well-known/farcaster.json (PLACEHOLDER) at project root/.well-known
  -> You MUST replace the placeholder values with the 'accountAssociation' object provided by Warpcast when verifying the domain.

Quick deploy steps:
1) Push this folder to a GitHub repo.
2) Connect the repo to Vercel (Import Project). When configuring, set:
   - Root Directory: project root (where index.html is)
   - Framework Preset: Vite
   - Build Command: npm run build
   - Output Directory: dist
3) In Vercel Project Settings -> Environment Variables, set:
   VITE_SEADROP_ADDRESS, VITE_NFT_CONTRACT_ADDRESS, VITE_RPC (see .env.example)
4) Deploy. After deployed, ensure the following URLs are accessible:
   - https://farcaster-punks-mint-6krc.vercel.app/
   - https://farcaster-punks-mint-6krc.vercel.app/miniapp.json
   - https://farcaster-punks-mint-6krc.vercel.app/.well-known/farcaster.json  (must be accessible for Warpcast verification)
5) Go to Warpcast domain verification page and paste the 'accountAssociation' JSON they give into .well-known/farcaster.json, then click Verify.
6) Once verified, posting links to your site on Warpcast will render Frame/Buttons.

Notes:
- .well-known/farcaster.json currently contains placeholders. DO NOT put private keys anywhere.
- Minting via the site uses users' wallets (mintPublic). No private server keys are required.
