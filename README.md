### 你好，我是 Ethan 👋

**专注打造「本地优先 · 零冗余依赖 · 边界可控」的 AI Agent 基础设施与效率工具。**  
*Building local-first, zero-bloat AI agent infrastructure & verifiable developer tools.*

拒绝臃肿黑盒与破坏性魔改，习惯用平台原生能力（`Node 24+ / SQLite / SwiftUI`）打磨轻量、可控、开箱即跑的工程工具。

---

### 🔥 开源代表项目 / Featured Projects

| 项目 | 定位 | 解决什么真实痛点 | 核心技术 |
| :--- | :--- | :--- | :--- |
| **[🏰 BastionCC（棱堡）](https://github.com/liangsiweiethan-wq/bastion-cc)** | AI Agent 远程工作台 · `v0.1.0` | 用反代 API 接第三方客户端容易打穿 Prompt Cache、几轮烧完 Claude Pro 额度；纯 SSH 又缺现代 UI。BastionCC 让服务端原生直呼 `claude --resume` 稳保高缓存命中率，外层配齐 Electron 桌面端、零依赖 Web 控制台（自动 SSE 实时流）、6 位配对码与多账号隔离仓。 | `TypeScript` · `Node 24` · `SQLite` · `Electron` |
| **[⚓ PromptKeel（龙骨）](https://github.com/liangsiweiethan-wq/promptkeel)** | 跨宿主 Prompt 编译器与自适应会话 · `v0.2.0` | 多套 AI 编程宿主（`DSH` / `Claude Code` / `Codex CLI` / `OpenCode`）规则碎片化、手改无回滚、多轮网关易被拒答与代理横幅污染。PromptKeel 以 `<480` token 硬上限确定性编译、保留 `SHA-256` 原始字节事务回滚，并内置 `promptkeel session` 两轴降级与 `127.0.0.1:7788` 本地工作台（零依赖、225 项测试全绿）。 | `JavaScript` · `Node 20+` · `Zero-Deps` · `SHA-256` |
| **[📌 PinCite（页锚）](https://github.com/liangsiweiethan-wq/pincite)** | 本地优先 PDF 引文精查工具 · `v0.3.0` | 面对上千份中英 PDF 核对逐字引文与准确页码时，预览容易丢选区、AI 易编造页码。PinCite 全程只读原 PDF，以 `index.db` + `fulltext.db` 双库检索并按 SHA-256 指纹验真回跳 UTF-16 精确高亮区间，严格分离物理页 / `/PageLabels` / 印刷页，内置 21 种引注体例与 stdio MCP 接口（零第三方依赖、1,130 项测试全绿）。 | `Swift 6` · `SwiftUI` · `PDFKit` · `SQLite FTS5` · `MCP` |
| **[🧠 AGY Context](https://github.com/liangsiweiethan-wq/agy-context)** | Antigravity 统一上下文记忆与守护 · `v2.0.1` | 跨长会话与压缩边界容易丢失早期指令和文件路径，全量读取原始日志又会打爆上下文窗口。AGY Context 将会话检索与压缩回水合二为一，基于原生 `node:sqlite` FTS5、ReDoS 安全正则与可选本地语义混合检索（`<= 4096B` 载荷预算），并经 `PreInvocation` Hook 自动回水关键状态（零外部依赖、101 项测试全绿）。 | `Node.js 22+` · `SQLite FTS5` · `MCP` · `Zero-Deps` |
| **[🗜️ AGY Auto Compact](https://github.com/liangsiweiethan-wq/agy-auto-compact)** | Antigravity 自动压缩与草稿防丢伴生插件 · `v2.0.0` | 手动 `/compact` 节奏难把控，且切页签或超限拦截时输入框草稿容易丢失。AGY Auto Compact 通过 Language Server RPC 与只读 SQLite 实时读取真实 Token 水位，支持空闲安全点自动压缩、事务级 WAL 草稿续发、Aux Pane 监控仪表盘与压缩后回水（零外部依赖、79 项测试全绿）。 | `Node.js 22+` · `Connect-RPC` · `CDP` · `Zero-Deps` |

---

### ⚙️ 工程原则 / Engineering Principles

- **原生优先，拒绝脆性魔改** — 直接基于官方 CLI `--resume`、系统原生 SDK 与浏览器标准构建，不靠拆包或重拼报文破坏上游兼容性。
- **控制 / 正文 / 执行 三面隔离** — 状态事件日志与加密正文（`AES-256-GCM`）物理分离，远端执行器采用反向轮询、不暴露入站端口。
- **发布即门禁** — 公开仓库标配自动化单元测试 / Socket E2E、CI 类型检查以及防隐私与密钥误提交的静态/Git 历史扫描门禁。

---

### 🧰 核心技术栈 / Core Stack

`TypeScript` · `Node.js 22+ / 24+` · `Python` · `Swift / SwiftUI` · `SQLite (FTS5 / WAL)` · `MCP` · `Antigravity Plugins` · `Electron` · `Docker` · `Linux / nftables`

---

### 📣 欢迎体验与交流 / Connect

- 欢迎到各仓库试跑本地体验模式（自带 `Mock` 适配器，无需账号 60 秒可跑通），觉得思路有启发欢迎点个 **Star ⭐** 或在 **Issues** 交流自建经验与改进建议！
- *Star if these tools help your workflow — feedback, bug reports, and PRs are always welcome in Issues.*
