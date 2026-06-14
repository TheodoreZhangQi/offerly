# Offerly HTML 迭代记录

本文件用于课程作业中的产品迭代过程展示。每次迭代前，上一版本会完整保存在 `versions/` 目录中；项目根目录的 `index.html` 始终代表最新版本。

## V2：演示与交付能力增强

日期：2026-06-14

### 本轮目标

解决纯 HTML Demo 在没有 API Key 时难以完整展示，以及分析报告不方便保存的问题。

### 新增功能

- 增加输入完整度进度条，实时提示简历、求职偏好和岗位 JD 的填写情况。
- 增加“演示分析（无需 API）”，没有模型 API 时也能完整展示产品流程和报告效果。
- 增加“复制报告”和“下载 Markdown”，便于保存与提交分析结果。
- 页面顶部增加当前版本标识。

### 保留版本

- [查看 V1 页面](versions/v1/index.html)
- [查看 V1 说明](versions/v1/README.md)

## V1：纯 HTML 基础版本

日期：2026-06-14

### 完成功能

- 完成 Offerly 纯 HTML 单页 Demo。
- 支持填写简历、求职偏好和岗位 JD。
- 支持 OpenAI-compatible Chat Completions 接口。
- 支持 DeepSeek 默认配置、加载示例、清空内容和中文 Markdown 报告。
- 支持 GitHub Pages、Cloudflare Pages、Netlify 和 Vercel 静态部署。

## 后续迭代建议

- V3：将报告顶部改造成可视化评分仪表盘和分项评分卡。
- V4：增加多岗位对比功能，支持同一份简历比较多个 JD。
- V5：增加安全服务端代理，让课程老师无需填写 API Key 即可体验。
