Farcaster Embed - Ready Files
============================

Files included:
 - index.html               (contains Open Graph + Farcaster Frame meta tags)
 - miniapp.json             (mini app manifest for Base)
 - .well-known/farcaster.json  (placeholder - fill with Warpcast-provided values)
 - README.txt               (this file)

Before deploying:
1. Replace 'farcaster-punks-mint-6krc.vercel.app' in index.html and miniapp.json with your actual domain (e.g., farcaster-punks.vercel.app).
2. Go to Warpcast domain verification page: https://warpcast.com/~/developers/verify
   - Enter your domain and follow instructions. Warpcast will provide an 'accountAssociation' object.
3. Copy the object values (header, payload, signature) into .well-known/farcaster.json (replace placeholders).
4. Deploy all files to your site root (so .well-known/farcaster.json is accessible at https://<your-domain>/.well-known/farcaster.json).
5. In Warpcast verify flow, click 'Verify' — Warpcast will fetch the JSON and confirm your domain.
6. After verification, when you post links to your site in Warpcast, the Frame will render with buttons and image.

Security note:
 - The farcaster.json contains only the verification token; do NOT include private keys anywhere.
