
## 部署（Cloudflare Workers）

推送到 `main` 分支後，Cloudflare Workers Builds 會自動執行 `npm run build`（輸出純靜態網站到 `out/`），再部署到 https://www.inmountain.tw 。
- `worker/index.js`：把 inmountain.tw 轉址到 www。
- 手動部署：`npm run build && npx wrangler deploy`
