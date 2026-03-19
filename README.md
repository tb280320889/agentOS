# AgentOS

AgentOS - Agent 项目治理体系：三层分离的 agent-first 项目治理体系

## 架构概览

```
┌──────────────────────────────────────────────────────┐
│  Layer 3: 应用层                                      │
│                                                       │
│  ┌──────────────────────────┐ ┌────────────────────┐  │
│  │  instantiation-protocol  │ │  project-design    │  │
│  │  PSP 实例化协议           │ │  项目设计文档       │  │
│  │  产出 PSP                │ │  消费 PSP 执行交付  │  │
│  └──────────────────────────┘ └────────────────────┘  │
├──────────────────────────────────────────────────────┤
│  Layer 2: 治理层                                      │
│                                                       │
│  ┌──────────────────────────┐ ┌────────────────────┐  │
│  │  governance-spec         │ │  engineering-      │  │
│  │  治理规范                │ │  standards         │  │
│  │  入口/状态/同步/权限      │ │  工程标准（跨项目） │  │
│  └──────────────────────────┘ └────────────────────┘  │
├──────────────────────────────────────────────────────┤
│  Layer 1: 实例层                                      │
│                                                       │
│  ┌──────────────────────────┐ ┌────────────────────┐  │
│  │  instance/               │ │  consolidated/     │  │
│  │  治理规范的落地实例       │ │  汇总版文档         │  │
│  └──────────────────────────┘ └────────────────────┘  │
└──────────────────────────────────────────────────────┘
```

## 快速开始

```bash
# 克隆仓库
git clone https://github.com/your-org/agentos.git
cd agentos

# 安装依赖
bun install

# 启动开发服务器
bun dev

# 访问 http://localhost:4173

# 局域网访问
bun serve:lan
# 访问 http://<your-ip>:4173
```

## 核心命令

```bash
# 开发
bun dev                    # 启动开发服务器
bun build                  # 构建文档
bun preview                # 预览构建结果
bun serve:lan              # 局域网服务

# 版本管理
bun changeset              # 添加变更记录
bun version                # 更新版本
bun release                # 构建并发布

# 质量检查
bun lint                   # 代码检查
bun typecheck              # 类型检查
bun test                   # 运行测试

# Agent 工具
bash scripts/evidence-pack.sh          # 生成 Evidence Pack
bash scripts/doc-sync-check.sh         # 文档同步检查
bash scripts/agent-sync.sh status      # Agent 同步状态
```

## 文档结构

```
.
├── governance-spec/                治理规范（跨项目可复用）
│   ├── core/                       设计说明、资产规范、入口链、角色契约
│   ├── rules/                      文档同步、状态系统、权限、Done 定义
│   ├── templates/                  STATE/PROGRESS/PLAN/ADR/ROLE 模板
│   └── roles/                      预定义角色契约
│
├── engineering-standards/          工程标准（跨项目可复用）
│   ├── 01-工程宪法.md
│   ├── 02-Monorepo与目录标准.md
│   ├── 03-提交-PR-发布标准.md
│   ├── 04-质量门禁与证据标准.md
│   ├── 05-安全与供应链标准.md
│   ├── 06-Agent权限与升级标准.md
│   ├── 07-知识引入与晋升标准.md
│   ├── 08-开源社区运营标准.md
│   └── 09-Agent Control Plane 与 Project State Ledger 标准.md
│
├── instantiation-protocol/         PSP 实例化协议
│   ├── core/                       定位、原则、角色拓扑
│   ├── protocol/                   9 个实例化协议
│   ├── output-contract/            PSP 输出规范
│   ├── roles/                      上游实例化角色
│   ├── templates/                  PSP 模板
│   └── prompts/                    实例化提示词
│
├── project-design/                 项目设计文档（本项目特有）
│   ├── core/                       系统边界、闭环、角色、权威源
│   ├── architecture/               部署拓扑、存储分层、RAG、Memory、编排
│   ├── governance/                 版本治理、审批门禁、安全、OSS
│   ├── runbooks/                   运行手册
│   ├── templates/                  项目特有模板
│   ├── contracts/                  数据契约
│   └── research/                   外部工具边界
│
├── instance/                       治理规范的落地实例
│   ├── AGENTS.md / STATE.md / PROGRESS.md / ARCHITECTURE.md
│   ├── plans/ / adr/ / docs/
│
├── consolidated/                   汇总版文档（历史参考）
│   ├── project-design-complete.md
│   └── instantiation-protocol-complete.md
│
├── docs/                           VitePress 文档源
│   ├── .vitepress/                 VitePress 配置
│   ├── guide/                      指南
│   ├── governance-spec/            治理规范（文档版）
│   ├── engineering-standards/      工程标准（文档版）
│   ├── instantiation-protocol/     实例化协议（文档版）
│   └── project-design/             项目设计（文档版）
│
├── scripts/                        工具脚本
├── .github/                        GitHub 配置
├── .changeset/                     Changeset 配置
├── .husky/                         Git hooks
│
├── AGENTS.md                       Agent 总入口
├── llms.txt                        LLM 最短索引
├── llms-full.txt                   LLM 展开版索引
├── README.md                       本文件
├── CONTRIBUTING.md                 贡献指南
├── CODE_OF_CONDUCT.md              行为准则
├── LICENSE                         Apache 2.0
├── CHANGELOG.md                    变更日志
├── package.json                    项目配置
├── turbo.json                      Turborepo 配置
├── release-plz.toml                发布配置
└── commitlint.config.cjs           Commitlint 配置
```

## 版本

| 组件 | 版本 | 说明 |
|------|------|------|
| governance-spec | v1.0 | 首次独立为跨项目规范 |
| engineering-standards | v1.1 | 从 project-design 中提取为顶层 |
| instantiation-protocol | v4.0.0 | PSP 实例化协议 |
| project-design | v1.1.0 | 项目设计文档（含 ACP 集成） |

## Agent 角色

| 角色 | 契约文件 | 核心职责 |
|------|---------|---------|
| docs-maintenance | governance-spec/roles/docs-maintenance.md | 设计文档维护 |
| development | governance-spec/roles/development.md | 代码交付 |
| test-qa | governance-spec/roles/test-qa.md | 质量保障 |
| release | governance-spec/roles/release.md | 发布管理 |

## 核心概念

### 四层结构
- **宪法层**：AGENTS.md、CONTRIBUTING.md、ARCHITECTURE.md（低频变更，需审批）
- **快照层**：STATE.md（当前状态）
- **日志层**：PROGRESS.md、CHANGELOG.md（历史记录）
- **决策层**：adr/（决策记录）

### 文档同步闭环
每次变更后必须判断是否触发文档同步，确保文档始终与代码同步。

### 质量门禁
- Evidence Pack 格式
- Conventional Commits
- 证据优先于断言

## 开源社区

- [GitHub Discussions](https://github.com/your-org/agentos/discussions) - 设计讨论
- [Issues](https://github.com/your-org/agentos/issues) - 问题报告
- [Discord](https://discord.gg/agentos) - 实时互动

## 贡献

请查看 [CONTRIBUTING.md](./CONTRIBUTING.md) 了解详情。

## 许可证

本项目采用 [Apache 2.0 License](./LICENSE)。
