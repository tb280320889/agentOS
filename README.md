# AgentOS

AgentOS - Agent 项目治理体系：三层分离的 agent-first 项目治理体系

## 架构概览

```
┌─────────────────────────────────────────────────────────────────┐
│  AgentOS 文档生态系统                                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  维护 Agent（设计 Agent）                                 │   │
│  │  - 全量阅读整个仓库                                       │   │
│  │  - AGENTS.md 作为核心常驻上下文                           │   │
│  │  - 配合人类提示词进行所有操作                             │   │
│  └─────────────────────────────────────────────────────────┘   │
│                           │                                     │
│                           ▼                                     │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  文档源（docs/ 目录）                                     │   │
│  │  - 68 个带 frontmatter 的文档                             │   │
│  │  - docs.manifest.ts 作为唯一真相源                        │   │
│  │  - 自动化工具：docs-compiler, docs-migrate                │   │
│  └─────────────────────────────────────────────────────────┘   │
│                           │                                     │
│          ┌────────────────┼────────────────┐                   │
│          ▼                ▼                ▼                   │
│  ┌───────────────┐ ┌───────────────┐ ┌───────────────┐       │
│  │  消费者 1     │ │  消费者 2     │ │  消费者 3     │       │
│  │  人类用户     │ │  Web Agent    │ │  MCP Agent    │       │
│  │               │ │               │ │               │       │
│  │  通过网页查看 │ │  通过 web 访问│ │  通过 MCP 获得│       │
│  │  VitePress    │ │  llms.txt     │ │  文档集结果   │       │
│  │  站点         │ │  URL fetch    │ │               │       │
│  └───────────────┘ └───────────────┘ └───────────────┘       │
│          │                │                │                   │
│          │                │                ▼                   │
│          │                │        ┌───────────────┐           │
│          │                │        │  PSP 生成     │           │
│          │                │        │  - 结合产品需求│           │
│          │                │        │  - 生成当地 PSP│           │
│          │                │        └───────────────┘           │
│          │                │                │                   │
│          │                │                ▼                   │
│          │                │        ┌───────────────┐           │
│          │                │        │  当地 Agent   │           │
│          │                │        │  只通过 PSP   │           │
│          │                │        │  进行后续开发 │           │
│          │                │        └───────────────┘           │
└─────────────────────────────────────────────────────────────────┘
```

## 消费者角色

### 1. 人类用户
通过 VitePress 站点浏览文档，适合学习和了解项目。

### 2. Web Agent
通过 HTTP API 访问文档，获取 llms.txt、单个文档等。

### 3. MCP Agent
通过 MCP 协议直接访问文档集，结合用户需求生成 PSP。

### 4. 维护 Agent
全量阅读仓库，通过 AGENTS.md 和命令行工具维护文档。

## 快速开始

```bash
# 克隆仓库
git clone https://github.com/tb280320889/agentOS.git
cd agentOS

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:4173

# 局域网访问
npm run serve:lan
# 访问 http://<your-ip>:4173
```

## 访问方式

### 1. 人类用户 - VitePress 站点
```bash
# 启动开发服务器
npm run dev

# 访问
http://localhost:4173
```

### 2. Web Agent - HTTP API
```bash
# 启动 API 服务器
npm run api:start

# 访问端点
curl http://localhost:4174/api/llms.txt
curl http://localhost:4174/api/docs
curl http://localhost:4174/api/doc/guide-index
```

**API 端点**：
- `GET /api/llms.txt` - 获取 llms.txt
- `GET /api/llms-full.txt` - 获取 llms-full.txt
- `GET /api/docs` - 获取文档列表
- `GET /api/modules` - 获取模块列表
- `GET /api/doc/:docId` - 获取单个文档
- `GET /api/path/*` - 根据路径获取文档
- `GET /api/dependencies/:docId` - 获取依赖关系
- `GET /api/search?q=query` - 搜索文档
- `GET /api/graph` - 获取依赖图

### 3. MCP Agent - MCP 协议
```bash
# 启动 MCP 服务器
npm run mcp:start

# 配置 MCP 客户端
# 将 mcp-server/mcp-config.example.json 添加到你的 MCP 配置
```

**MCP 工具**：
- `get_doc_list` - 获取文档列表
- `get_doc` - 获取指定文档
- `get_doc_by_path` - 根据路径获取文档
- `get_dependencies` - 获取依赖关系
- `search_docs` - 搜索文档

### 4. 维护 Agent - 命令行工具
```bash
# 查看文档索引
bun docs index

# 预览文档
bun docs preview <docId>

# 编辑文档
bun docs new <docId> <title> <module>
bun docs move <docId> <newPath>
bun docs deprecate <docId> [replacement]

# 验证和构建
bun docs validate
bun docs build
```

## 核心命令

```bash
# 开发
npm run dev                    # 启动开发服务器
npm run build                  # 构建文档
npm run preview                # 预览构建结果
npm run serve:lan              # 局域网服务

# API 服务
npm run api:start              # 启动 API 服务器
npm run mcp:start              # 启动 MCP 服务器

# 文档管理
bun docs index                 # 查看文档索引
bun docs preview <docId>       # 预览文档
bun docs validate              # 验证一致性
bun docs build                 # 完整构建
bun docs new ...               # 创建文档
bun docs move ...              # 移动文档
bun docs deprecate ...         # 废弃文档
```

## 文档结构

```
docs/
├── guide/                        # 指南
├── governance-spec/              # 治理规范（跨项目可复用）
│   ├── core/                     # 设计说明、资产规范、入口链、角色契约
│   ├── rules/                    # 文档同步、状态系统、权限、Done 定义
│   ├── templates/                # STATE/PROGRESS/PLAN/ADR/ROLE 模板
│   └── roles/                    # 预定义角色契约
│
├── engineering-standards/        # 工程标准（跨项目可复用）
│   ├── 01-工程宪法.md
│   ├── 02-Monorepo与目录标准.md
│   ├── 03-提交-PR-发布标准.md
│   ├── 04-质量门禁与证据标准.md
│   ├── 05-安全与供应链标准.md
│   ├── 06-Agent权限与升级标准.md
│   ├── 07-知识引入与Canon晋升标准.md
│   ├── 08-开源社区运营标准.md
│   └── 09-Agent Control Plane 与 Project State Ledger 标准.md
│
├── instantiation-protocol/       # PSP 实例化协议
│   ├── core/                     # 定位、原则、角色拓扑
│   ├── protocol/                 # 9 个实例化协议
│   ├── output-contract/          # PSP 输出规范
│   ├── roles/                    # 上游实例化角色
│   ├── templates/                # PSP 模板
│   └── prompts/                  # 实例化提示词
│
└── project-design/               # 项目设计文档（本项目特有）
    ├── core/                     # 系统边界、闭环、角色、权威源
    ├── architecture/             # 部署拓扑、存储分层、RAG、Memory、编排
    ├── governance/               # 版本治理、审批门禁、安全、OSS
    ├── runbooks/                 # 运行手册
    ├── templates/                # 项目特有模板
    ├── contracts/                # 数据契约
    └── research/                 # 外部工具边界
```

## 核心概念

### docId
每个文档的唯一标识符，格式：`module-name`，例如：
- `guide-index` - 指南概述
- `governance-core-asset-spec` - 核心资产规范
- `engineering-constitution` - 工程宪法

### frontmatter
每个文档的元数据，包含 docId、title、module、canonicalPath、status、dependsOn 等。

### manifest
所有文档的元数据注册表，位于 `scripts/docs-compiler/manifest.ts`，是唯一真相源。

### 四层结构
- **宪法层**：AGENTS.md、CONTRIBUTING.md（低频变更，需审批）
- **快照层**：文档当前状态
- **日志层**：CHANGELOG.md（历史记录）
- **决策层**：adr/（决策记录）

## 开源社区

- [GitHub](https://github.com/tb280320889/agentOS) - 项目仓库
- [Issues](https://github.com/tb280320889/agentOS/issues) - 问题报告

## 贡献

请查看 [CONTRIBUTING.md](./CONTRIBUTING.md) 了解详情。

## 许可证

本项目采用 [Apache 2.0 License](./LICENSE)。
