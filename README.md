# Offerly HTML API

这是 Offerly 的 Cloudflare Worker + Static Assets 独立部署版本，不包含原项目 Git 记录和历史版本。网页静态资源位于 `public/`，Cloudflare 部署时不会公开 Worker 源码和项目配置文件。

- 页面展示、模型设置按钮和自定义 Key 输入保持不变。
- 自定义 Key 留空时，前端请求同域 `/api/chat`，Worker 使用 Cloudflare Secret `API_KEY` 调用 DeepSeek。
- 用户主动填写自定义 Key 时，浏览器直接请求 DeepSeek。
- 项目代码不包含默认真实 API Key。

## 本地运行

```bash
npm install
cp .dev.vars.example .dev.vars
```

在 `.dev.vars` 中填写：

```text
API_KEY=你的新DeepSeekKey
```

启动：

```bash
npm run dev
```

## 部署和配置 Secret

```bash
npx wrangler login
npm run deploy
npx wrangler secret put API_KEY
```

最后一条命令会要求粘贴新的 DeepSeek API Key。Key 只保存在 Cloudflare Secret 中，不会进入网页源码或 Git 仓库。

也可以在首次部署后进入 Cloudflare Dashboard：

```text
Workers & Pages
→ offerly-html-api
→ Settings
→ Variables and Secrets
→ Add
→ API_KEY
→ Encrypt
```

## 安全要求

- 不要将真实 Key 写入 `index.html`、`worker.js` 或 README。
- 不要提交 `.dev.vars`、`.env` 或其他本地 Secret 文件。
- 建议限制 DeepSeek 账户余额并监控调用量。
