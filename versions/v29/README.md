# Offerly HTML：AI 求职匹配与简历优化助手

Offerly HTML 是一个无需运行 Python、无需安装依赖的纯静态网页 Demo。用户输入学生简历、求职偏好和目标岗位 JD 后，页面直接调用 DeepSeek Chat Completions 接口，生成中文匹配分析报告。

## 功能

- 岗位匹配度评分与分项说明
- 推荐等级：优先投递、可以尝试、暂不建议
- 匹配优势和主要差距分析
- 具体简历优化建议
- 优化后的简历表述
- 投递策略建议
- 从推荐岗位卡片和意向池进入精细化官方招聘及全网招聘搜索
- 将岗位匹配长报告拆分为可折叠模块
- 清空内容和移动端适配
- 内置默认 DeepSeek API Key，也可在页面中临时替换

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
│   ├── v12/
│   └── v13/
└── README.md
```

## 版本与迭代展示

- 项目根目录的 `index.html` 始终是最新版本。
- 每次开发新版本前，将上一版本完整保存到 `versions/v版本号/`。
- [CHANGELOG.md](CHANGELOG.md) 记录每轮目标、新增功能、问题与后续计划。

当前版本为 **V29**。“已导入个人画像”会通过大模型提取关键信息，并完整展示为两行摘要，不再使用省略号截断。

## 默认 API 调用

当前页面直接请求：

```text
https://api.deepseek.com/chat/completions
```

模型固定为 `deepseek-chat`。模型设置中留空会恢复内置默认 Key，也可以填写另一个 DeepSeek API Key 临时替换。当前默认 Key 已通过“测试连接”和完整 JD 匹配分析验证，可直接生成报告。

## V3 使用流程

1. 在第一页直接填写个人信息，或上传 PDF、DOCX、TXT 简历文件。
2. 检查并修改自动识别的简历文本。
3. 选择“推荐岗位”或“岗位匹配”。
4. 进入对应第二页，填写求职偏好或目标岗位 JD。
5. 使用模型 API 生成报告，或点击无需 API 的演示按钮查看完整流程。

用户进入第二页后，可以随时重新选择任务，或直接在“推荐岗位”和“岗位匹配”之间切换。切换过程中已填写的个人信息、求职偏好、JD 和报告都会保留。

在岗位推荐页：

- 左滑岗位卡，或点击“加入意向”，将岗位保存到意向池。
- 右滑岗位卡，或点击“不感兴趣”，跳过岗位。
- 点击“官方招聘”或“全网招聘”，在新页面搜索实时职位。
- 点击顶部“意向岗位”进入独立意向池。
- 在意向池点击“匹配分析”，会将岗位信息带入岗位匹配页并自动开始分析，无需再次点击。

岗位匹配报告会自动将评分、推荐等级和优势归入“匹配评价”，将差距和风险归入“差距分析”，将简历优化与投递策略归入“行动建议”，并将具体学习知识、技能与资源链接归入“学习提升”。默认展开匹配评价，并支持“展开全部 / 收起全部”。

PDF 和 DOCX 文本识别使用浏览器端开源库，首次打开页面需要联网加载解析组件。扫描版 PDF 暂不支持 OCR。

## 本地使用

直接双击 `index.html`，或将其拖入浏览器即可打开，无需运行任何命令。

1. 点击页面右上角的“模型设置”。
2. 页面默认使用内置 DeepSeek API Key；也可在“模型设置”中替换 Key。
3. 填写简历、求职偏好和岗位 JD。
4. 点击“开始匹配分析”。

在“模型设置”中点击“测试连接”，确认连接成功后再执行岗位推荐或匹配分析。

## 重要安全说明

纯前端网页无法安全隐藏共享 API Key。当前 V14 按课程 Demo 要求将默认 Key 写入 `index.html`，因此任何访问者都可以提取并使用它。公开部署会消耗该 Key 的额度，建议限制额度并在展示结束后撤销。

部分模型服务可能禁止浏览器跨域请求。如果出现 CORS 或跨域错误，需要改用支持浏览器调用的接口，或增加 Cloudflare Workers、Vercel Functions 等服务端代理。

当前版本不会将 AI 生成内容声明为正在招聘的真实岗位。已支持腾讯、字节、阿里、京东、百度、美团、小米、华为、网易和快手官方招聘站直达；腾讯和字节会携带推荐岗位关键词。无法识别公司时不显示“官方招聘”，仅保留全网招聘。若需要在 Offerly 页面内直接展示实时岗位，需要接入平台授权的招聘数据 API 和服务端代理。

## 部署至 GitHub Pages

1. 注册或登录 GitHub。
2. 创建一个公开仓库，例如 `offerly-html`。
3. 将 `index.html` 和 `README.md` 上传到仓库根目录。
4. 进入仓库 **Settings → Pages**。
5. 在 **Build and deployment** 中选择从分支部署。
6. 选择包含文件的分支和根目录，保存配置。
7. 等待部署完成并获取公网链接。

## 部署至 Cloudflare Pages、Netlify 或 Vercel

将当前目录连接至对应平台，使用静态站点部署即可：

- 不需要构建命令
- 输出目录选择项目根目录
- 入口文件为 `index.html`

## 替换 API Key

点击页面右上角“模型设置”，填写新的 DeepSeek API Key 并保存。当前版本不展示或修改 Base URL 和模型名称。

## 课程作业交付

建议提交以下内容：

1. 可访问的 Offerly HTML 公网链接；
2. 项目源代码；
3. 1000 字以内方案说明文档；
4. 可选的 3 分钟以内演示视频。

## 免责声明

本工具仅用于求职辅助和简历优化参考，不替代真实招聘决策，也不保证获得面试或录用机会。
