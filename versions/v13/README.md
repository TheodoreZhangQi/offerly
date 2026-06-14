# Offerly HTML：AI 求职匹配与简历优化助手

Offerly HTML 是一个无需运行 Python、无需安装依赖的纯静态网页 Demo。用户输入学生简历、求职偏好和目标岗位 JD 后，页面通过 OpenAI-compatible Chat Completions 接口调用大模型，生成中文匹配分析报告。

## 功能

- 岗位匹配度评分与分项说明
- 推荐等级：优先投递、可以尝试、暂不建议
- 匹配优势和主要差距分析
- 具体简历优化建议
- 优化后的简历 bullet 示例
- 投递策略建议
- 加载示例、清空内容和移动端适配
- 支持 DeepSeek、腾讯混元、通义千问、OpenAI 等兼容接口

## 项目结构

```text
offerly-html/
├── index.html
├── CHANGELOG.md
├── functions/
│   └── api/
│       └── chat.js
├── package.json
├── .assetsignore
├── .dev.vars.example
├── .gitignore
├── versions/
│   ├── v1/
│   │   ├── index.html
│   │   └── README.md
│   ├── v2/
│       ├── index.html
│       ├── README.md
│       └── CHANGELOG.md
│   ├── v3/
│       ├── index.html
│       ├── README.md
│       └── CHANGELOG.md
│   ├── v4/
│       ├── index.html
│       ├── README.md
│       └── CHANGELOG.md
│   ├── v5/
│       ├── index.html
│       ├── README.md
│       └── CHANGELOG.md
│   ├── v6/
│       ├── index.html
│       ├── README.md
│       └── CHANGELOG.md
│   ├── v7/
│       ├── index.html
│       ├── README.md
│       └── CHANGELOG.md
│   ├── v8/
│       ├── index.html
│       ├── README.md
│       └── CHANGELOG.md
│   ├── v9/
│       ├── index.html
│       ├── README.md
│       └── CHANGELOG.md
│   ├── v10/
│       ├── index.html
│       ├── README.md
│       └── CHANGELOG.md
│   ├── v11/
│       ├── index.html
│       ├── README.md
│       ├── CHANGELOG.md
│       └── functions/
│   └── v12/
│       ├── index.html
│       ├── README.md
│       ├── CHANGELOG.md
│       └── functions/
└── README.md
```

## 版本与迭代展示

- 项目根目录的 `index.html` 始终是最新版本。
- 每次开发新版本前，将上一版本完整保存到 `versions/v版本号/`。
- [CHANGELOG.md](CHANGELOG.md) 记录每轮目标、新增功能、问题与后续计划。

当前版本为 **V13**，已配置本地默认 Demo Key，并提供 Cloudflare Pages Functions 启动方式。

## 默认后端 API

默认请求同源地址 `/api/chat`。后端只从 Secret 读取：

- `API_KEY`

真实 API Key 不应写入 `index.html`、README、Git 仓库或聊天消息。已经公开的 Key 应立即撤销并重新生成。

### 本地运行默认后端

需要安装 Node.js，然后执行：

```bash
npm install
npm run dev
```

Wrangler 会读取被 `.gitignore` 排除的 `.dev.vars`，启动支持 `/api/chat` 的本地 Demo。直接双击 HTML 或使用普通静态服务器无法运行后端代理。

### Cloudflare Pages 配置

1. 将项目连接至 Cloudflare Pages。
2. 进入项目 **Settings → Variables and Secrets**。
3. 将新的 `API_KEY` 配置为加密 Secret。
4. 重新部署项目。
5. 打开页面，在“模型设置”中不填写个人 Key，直接点击“测试连接”。

公开 Demo 会消耗你的模型额度，建议配置 Cloudflare 速率限制并监控 API 用量。

## V3 使用流程

1. 在第一页直接填写个人信息，或上传 PDF、DOCX、TXT 简历文件。
2. 检查并修改自动识别的简历文本。
3. 选择“根据个人信息找工作”或“匹配已有的 JD”。
4. 进入对应第二页，填写求职偏好或目标岗位 JD。
5. 使用模型 API 生成报告，或点击无需 API 的演示按钮查看完整流程。

用户进入第二页后，可以随时重新选择任务，或直接在“找工作”和“匹配 JD”之间切换。切换过程中已填写的个人信息、求职偏好、JD 和报告都会保留。

在岗位推荐页：

- 左滑岗位卡，或点击“加入意向”，将岗位保存到意向池。
- 右滑岗位卡，或点击“不感兴趣”，跳过岗位。
- 点击顶部“意向岗位”进入独立意向池。
- 在意向池点击“匹配分析”，可将岗位信息带入 JD 匹配页。

PDF 和 DOCX 文本识别使用浏览器端开源库，首次打开页面需要联网加载解析组件。扫描版 PDF 暂不支持 OCR。

## 本地使用

直接双击 `index.html`，或将其拖入浏览器即可打开，无需运行任何命令。

1. 点击页面右上角的“模型设置”。
2. 默认使用 Demo 后端；如需使用自己的额度，选择“个人 Key”并填写 DeepSeek API Key。
3. 填写简历、求职偏好和岗位 JD。
4. 点击“开始匹配分析”。

DeepSeek 配置示例：

```text
BASE_URL=https://api.deepseek.com
MODEL_NAME=deepseek-chat
```

API Key 只保存在当前页面内存中，刷新页面后会清除，不会写入网页文件或浏览器存储。

在“模型设置”中点击“测试连接”，确认连接成功后再执行岗位推荐或匹配分析。

## 重要安全说明

纯前端网页无法安全隐藏共享 API Key。请勿将真实密钥写入 `index.html`、公开仓库或课程文档。

部分模型服务可能禁止浏览器跨域请求。如果出现 CORS 或跨域错误，需要改用支持浏览器调用的接口，或增加 Cloudflare Workers、Vercel Functions 等服务端代理。

如果希望课程老师打开链接后无需填写 API Key 即可直接体验，必须使用服务端代理，并把 API Key 配置为平台 Secret。

## 部署至 GitHub Pages

1. 注册或登录 GitHub。
2. 创建一个公开仓库，例如 `offerly-html`。
3. 将 `index.html` 和 `README.md` 上传到仓库根目录。
4. 进入仓库 **Settings → Pages**。
5. 在 **Build and deployment** 中选择从分支部署。
6. 选择包含文件的分支和根目录，保存配置。
7. 等待部署完成并获取公网链接。

示例链接：

```text
https://your-username.github.io/offerly-html/
```

## 部署至 Cloudflare Pages、Netlify 或 Vercel

将当前目录连接至对应平台，使用静态站点部署即可：

- 不需要构建命令
- 输出目录选择项目根目录
- 入口文件为 `index.html`

## 切换模型

点击页面右上角“配置模型 API”，修改：

- `API_KEY`
- `BASE_URL`
- `MODEL_NAME`

模型服务必须兼容 OpenAI Chat Completions 请求格式，并允许浏览器跨域访问。

## 课程作业交付

建议提交以下内容：

1. 可访问的 Offerly HTML 公网链接；
2. 项目源代码；
3. 1000 字以内方案说明文档；
4. 可选的 3 分钟以内演示视频。

## 免责声明

本工具仅用于求职辅助和简历优化参考，不替代真实招聘决策，也不保证获得面试或录用机会。
