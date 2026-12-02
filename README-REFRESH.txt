# EXPENSA visual refresh

This update refreshes the authenticated app shell, dashboard, and transactions screen.

## Apply it safely
1. Stop the Vite server.
2. Keep your existing `expensa/.env` file safe; it is intentionally NOT included in this ZIP.
3. Make a backup of your current `src` folder.
4. Extract this ZIP. Copy the included `src` folder into your existing `expensa` project and allow it to replace the matching files.
5. Do not replace `package.json`, `package-lock.json`, or `.env`.
6. In the project terminal run:
   ```bash
   npm install
   npm run dev
   ```

The redesign preserves the existing Supabase transaction service and auth context. It adds a shared animated navigation shell with a Back control, responsive sidebar, animated page transitions, an animated dashboard, quote of the day, and a redesigned transaction form/history.

Only the routes already implemented in this project are shown in the sidebar: Dashboard and Transactions (or Admin Overview and Users). Other menu destinations were not wired to real pages in the supplied project, so they are intentionally not presented as working links.

## Notes
- The uploaded archive contained `.env`; this refreshed archive excludes it. Do not share your `.env` publicly.
- Motion respects the user's reduced-motion preference.
- If npm reports a dependency issue, run `npm install` in your local project rather than reusing the uploaded `node_modules`.
