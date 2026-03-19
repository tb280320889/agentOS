$ bun run scripts/docs-compiler/agent-index.ts index
# AgentOS 文档索引

> 本文档由 docs-compiler 自动生成，Agent 快速参考用

## 模块结构

### guide

- **guide-index**: 介绍 → `/guide/`
- **guide-getting-started**: 快速开始 → `/guide/getting-started`
  - 依赖: guide-index
- **guide-architecture**: 架构概览 → `/guide/architecture`
  - 依赖: guide-index
- **guide-doc-automation**: 文档自动化检查 → `/guide/doc-automation`
  - 依赖: guide-index

### governance-spec

- **governance-readme**: 治理规范概述 → `/governance-spec/`
- **governance-design-spec**: ACP 设计说明 → `/governance-spec/core/01-ACP设计说明`
  - 依赖: governance-readme
- **governance-core-asset-spec**: 核心资产规范 → `/governance-spec/core/02-核心资产规范`
  - 依赖: governance-design-spec
- **governance-entry-chain**: 入口链与读取顺序 → `/governance-spec/core/03-入口链与读取顺序`
  - 依赖: governance-core-asset-spec
- **governance-agent-role-template**: Agent 角色契约模板 → `/governance-spec/core/04-Agent角色契约模板`
  - 依赖: governance-entry-chain
- **governance-doc-sync**: 文档同步闭环 → `/governance-spec/rules/01-文档同步闭环`
  - 依赖: governance-core-asset-spec
- **governance-state-system**: 状态系统与过期机制 → `/governance-spec/rules/02-状态系统与过期机制`
  - 依赖: governance-core-asset-spec
- **governance-permission-boundary**: 权限与修改边界 → `/governance-spec/rules/03-权限与修改边界`
  - 依赖: governance-core-asset-spec
- **governance-done-definition**: Done 定义 → `/governance-spec/rules/04-Done定义`
  - 依赖: governance-core-asset-spec
- **governance-role-docs-maintenance**: 文档维护角色 → `/governance-spec/roles/docs-maintenance`
  - 依赖: governance-agent-role-template
- **governance-role-development**: 开发角色 → `/governance-spec/roles/development`
  - 依赖: governance-agent-role-template
- **governance-role-test-qa**: 测试 QA 角色 → `/governance-spec/roles/test-qa`
  - 依赖: governance-agent-role-template
- **governance-role-release**: 发布角色 → `/governance-spec/roles/release`
  - 依赖: governance-agent-role-template
- **governance-template-adr**: ADR 模板 → `/governance-spec/templates/ADR`
  - 依赖: governance-core-asset-spec
- **governance-template-plan**: PLAN 模板 → `/governance-spec/templates/PLAN`
  - 依赖: governance-core-asset-spec
- **governance-template-progress**: PROGRESS 模板 → `/governance-spec/templates/PROGRESS`
  - 依赖: governance-core-asset-spec
- **governance-template-state**: STATE 模板 → `/governance-spec/templates/STATE`
  - 依赖: governance-core-asset-spec

### engineering-standards

- **engineering-constitution**: 工程宪法 → `/engineering-standards/01-工程宪法`
- **engineering-monorepo**: Monorepo 与目录标准 → `/engineering-standards/02-Monorepo与目录标准`
  - 依赖: engineering-constitution
- **engineering-commit-pr-release**: 提交、PR 与发布标准 → `/engineering-standards/03-提交-PR-发布标准`
  - 依赖: engineering-constitution
- **engineering-quality-gate**: 质量门禁与证据标准 → `/engineering-standards/04-质量门禁与证据标准`
  - 依赖: engineering-constitution
- **engineering-security**: 安全与供应链标准 → `/engineering-standards/05-安全与供应链标准`
  - 依赖: engineering-constitution
- **engineering-agent-permission**: Agent 权限与升级标准 → `/engineering-standards/06-Agent权限与升级标准`
  - 依赖: engineering-constitution
- **engineering-knowledge-promotion**: 知识引入与 Canon 晋升标准 → `/engineering-standards/07-知识引入与Canon晋升标准`
  - 依赖: engineering-constitution
- **engineering-oss-community**: 开源社区运营标准 → `/engineering-standards/08-开源社区运营标准`
  - 依赖: engineering-constitution
- **engineering-acp-psl**: ACP 与 PSL 标准 → `/engineering-standards/09-Agent Control Plane 与 Project State Ledger 标准`
  - 依赖: engineering-constitution, governance-design-spec

### instantiation-protocol

- **instantiation-readme**: 实例化协议概述 → `/instantiation-protocol/`
- **instantiation-boundary**: 定位与系统边界 → `/instantiation-protocol/core/01-定位与系统边界`
  - 依赖: instantiation-readme
- **instantiation-principles**: 核心原则与决策哲学 → `/instantiation-protocol/core/02-核心原则与决策哲学`
  - 依赖: instantiation-boundary
- **instantiation-role-topology**: 角色与工件拓扑 → `/instantiation-protocol/core/03-角色与工件拓扑`
  - 依赖: instantiation-principles
- **instantiation-lifecycle**: 实例化生命周期 → `/instantiation-protocol/protocol/01-实例化生命周期`
  - 依赖: instantiation-role-topology
- **instantiation-clarification**: 多轮澄清与提问预算 → `/instantiation-protocol/protocol/02-多轮澄清与提问预算`
  - 依赖: instantiation-lifecycle
- **instantiation-gray-area**: 灰区-默认假设-阻塞升级 → `/instantiation-protocol/protocol/03-灰区-默认假设-阻塞升级协议`
  - 依赖: instantiation-lifecycle
- **instantiation-benchmark**: 对标产品吸收 → `/instantiation-protocol/protocol/04-对标产品吸收协议`
  - 依赖: instantiation-lifecycle
- **instantiation-semantic**: 设计语义编译 → `/instantiation-protocol/protocol/05-设计语义编译协议`
  - 依赖: instantiation-lifecycle
- **instantiation-freeze**: 输出编译与冻结 → `/instantiation-protocol/protocol/06-输出编译与冻结协议`
  - 依赖: instantiation-lifecycle
- **instantiation-disclosure**: 上下文渐进披露 → `/instantiation-protocol/protocol/07-上下文渐进披露协议`
  - 依赖: instantiation-lifecycle
- **instantiation-conflict**: 冲突裁决与权威源 → `/instantiation-protocol/protocol/08-冲突裁决与权威源协议`
  - 依赖: instantiation-lifecycle
- **instantiation-versioning**: 版本迭代与变更治理 → `/instantiation-protocol/protocol/09-版本迭代与变更治理协议`
  - 依赖: instantiation-lifecycle
- **instantiation-psp-spec**: 项目启动文档包总规范 → `/instantiation-protocol/output-contract/01-项目启动文档包总规范`
  - 依赖: instantiation-freeze
- **instantiation-agent-topology**: 下游开发 Agent 团队拓扑 → `/instantiation-protocol/output-contract/02-下游开发Agent团队拓扑规范`
  - 依赖: instantiation-psp-spec
- **instantiation-doc-index**: 文档索引与追溯规范 → `/instantiation-protocol/output-contract/03-文档索引与追溯规范`
  - 依赖: instantiation-psp-spec
- **instantiation-acp-init**: ACP 初始化规范 → `/instantiation-protocol/output-contract/04-ACP初始化规范`
  - 依赖: instantiation-psp-spec, governance-design-spec

### project-design

- **project-boundary**: 定位与系统边界 → `/project-design/core/01-定位与系统边界`
- **project-loop**: 闭环定义与核心原则 → `/project-design/core/02-闭环定义与核心原则`
  - 依赖: project-boundary
- **project-role-topology**: 角色与职责拓扑 → `/project-design/core/03-角色与职责拓扑`
  - 依赖: project-loop
- **project-authority**: 权威源与工件地图 → `/project-design/core/04-权威源与工件地图`
  - 依赖: project-loop
- **project-arch-overview**: 逻辑架构总览 → `/project-design/architecture/01-逻辑架构总览`
  - 依赖: project-boundary
- **project-arch-workspace**: Workspace A/B/C 与存储分层 → `/project-design/architecture/02-Workspace-A-B-C与存储分层`
  - 依赖: project-arch-overview
- **project-arch-rag**: RAG 与 ContextBroker → `/project-design/architecture/03-RAG与ContextBroker设计`
  - 依赖: project-arch-overview
- **project-arch-memory**: Memory 与运行态分层 → `/project-design/architecture/04-Memory与运行态分层`
  - 依赖: project-arch-overview
- **project-arch-openfang**: OpenFang 维护 Agent 编排 → `/project-design/architecture/05-OpenFang维护Agent编排设计`
  - 依赖: project-arch-overview
- **project-governance-version**: 版本治理与知识晋升 → `/project-design/governance/01-版本治理与知识晋升`
  - 依赖: project-authority
- **project-governance-approval**: 审批门禁与回滚机制 → `/project-design/governance/02-审批门禁与回滚机制`
  - 依赖: project-governance-version
- **project-governance-security**: 安全权限与审计模型 → `/project-design/governance/03-安全权限与审计模型`
  - 依赖: project-governance-version
- **project-governance-oss**: OSS 社区与协作治理 → `/project-design/governance/04-OSS社区与协作治理`
  - 依赖: project-governance-version
- **project-runbook-aidd-to-delivery**: 从 AIDP 到交付启动 → `/project-design/runbooks/01-从AIDP到交付启动`
  - 依赖: project-boundary
- **project-runbook-canon**: 从经验到 Canon 升级 → `/project-design/runbooks/02-从经验到Canon升级`
  - 依赖: project-runbook-aidd-to-delivery
- **project-runbook-external-doc**: 从外部文档变更到 Skill 更新 → `/project-design/runbooks/03-从外部官方文档变更到Skill更新`
  - 依赖: project-runbook-aidd-to-delivery
- **project-runbook-incident**: 事故响应与冻结解除 → `/project-design/runbooks/04-事故响应与冻结解除`
  - 依赖: project-runbook-aidd-to-delivery
- **project-runbook-task-lifecycle**: 任务生命周期与状态闭环 → `/project-design/runbooks/05-任务生命周期与状态闭环`
  - 依赖: project-runbook-aidd-to-delivery
- **project-runbook-public-docs**: 从内部文档到 Public Docs → `/project-design/runbooks/06-从内部文档到Public Docs与llms导出`
  - 依赖: project-runbook-aidd-to-delivery, governance-doc-sync
- **project-research-selection**: 选型依据与外部能力边界 → `/project-design/research/01-选型依据与外部能力边界`
  - 依赖: project-boundary
- **project-research-references**: 官方参考源清单 → `/project-design/research/02-官方参考源清单`
  - 依赖: project-research-selection

## 快速查询

| docId | 标题 | 模块 |
|-------|------|------|
| engineering-acp-psl | ACP 与 PSL 标准 | engineering-standards |
| engineering-agent-permission | Agent 权限与升级标准 | engineering-standards |
| engineering-commit-pr-release | 提交、PR 与发布标准 | engineering-standards |
| engineering-constitution | 工程宪法 | engineering-standards |
| engineering-knowledge-promotion | 知识引入与 Canon 晋升标准 | engineering-standards |
| engineering-monorepo | Monorepo 与目录标准 | engineering-standards |
| engineering-oss-community | 开源社区运营标准 | engineering-standards |
| engineering-quality-gate | 质量门禁与证据标准 | engineering-standards |
| engineering-security | 安全与供应链标准 | engineering-standards |
| governance-agent-role-template | Agent 角色契约模板 | governance-spec |
| governance-core-asset-spec | 核心资产规范 | governance-spec |
| governance-design-spec | ACP 设计说明 | governance-spec |
| governance-doc-sync | 文档同步闭环 | governance-spec |
| governance-done-definition | Done 定义 | governance-spec |
| governance-entry-chain | 入口链与读取顺序 | governance-spec |
| governance-permission-boundary | 权限与修改边界 | governance-spec |
| governance-readme | 治理规范概述 | governance-spec |
| governance-role-development | 开发角色 | governance-spec |
| governance-role-docs-maintenance | 文档维护角色 | governance-spec |
| governance-role-release | 发布角色 | governance-spec |
| governance-role-test-qa | 测试 QA 角色 | governance-spec |
| governance-state-system | 状态系统与过期机制 | governance-spec |
| governance-template-adr | ADR 模板 | governance-spec |
| governance-template-plan | PLAN 模板 | governance-spec |
| governance-template-progress | PROGRESS 模板 | governance-spec |
| governance-template-state | STATE 模板 | governance-spec |
| guide-architecture | 架构概览 | guide |
| guide-doc-automation | 文档自动化检查 | guide |
| guide-getting-started | 快速开始 | guide |
| guide-index | 介绍 | guide |
| instantiation-acp-init | ACP 初始化规范 | instantiation-protocol |
| instantiation-agent-topology | 下游开发 Agent 团队拓扑 | instantiation-protocol |
| instantiation-benchmark | 对标产品吸收 | instantiation-protocol |
| instantiation-boundary | 定位与系统边界 | instantiation-protocol |
| instantiation-clarification | 多轮澄清与提问预算 | instantiation-protocol |
| instantiation-conflict | 冲突裁决与权威源 | instantiation-protocol |
| instantiation-disclosure | 上下文渐进披露 | instantiation-protocol |
| instantiation-doc-index | 文档索引与追溯规范 | instantiation-protocol |
| instantiation-freeze | 输出编译与冻结 | instantiation-protocol |
| instantiation-gray-area | 灰区-默认假设-阻塞升级 | instantiation-protocol |
| instantiation-lifecycle | 实例化生命周期 | instantiation-protocol |
| instantiation-principles | 核心原则与决策哲学 | instantiation-protocol |
| instantiation-psp-spec | 项目启动文档包总规范 | instantiation-protocol |
| instantiation-readme | 实例化协议概述 | instantiation-protocol |
| instantiation-role-topology | 角色与工件拓扑 | instantiation-protocol |
| instantiation-semantic | 设计语义编译 | instantiation-protocol |
| instantiation-versioning | 版本迭代与变更治理 | instantiation-protocol |
| project-arch-memory | Memory 与运行态分层 | project-design |
| project-arch-openfang | OpenFang 维护 Agent 编排 | project-design |
| project-arch-overview | 逻辑架构总览 | project-design |
| project-arch-rag | RAG 与 ContextBroker | project-design |
| project-arch-workspace | Workspace A/B/C 与存储分层 | project-design |
| project-authority | 权威源与工件地图 | project-design |
| project-boundary | 定位与系统边界 | project-design |
| project-governance-approval | 审批门禁与回滚机制 | project-design |
| project-governance-oss | OSS 社区与协作治理 | project-design |
| project-governance-security | 安全权限与审计模型 | project-design |
| project-governance-version | 版本治理与知识晋升 | project-design |
| project-loop | 闭环定义与核心原则 | project-design |
| project-research-references | 官方参考源清单 | project-design |
| project-research-selection | 选型依据与外部能力边界 | project-design |
| project-role-topology | 角色与职责拓扑 | project-design |
| project-runbook-aidd-to-delivery | 从 AIDP 到交付启动 | project-design |
| project-runbook-canon | 从经验到 Canon 升级 | project-design |
| project-runbook-external-doc | 从外部文档变更到 Skill 更新 | project-design |
| project-runbook-incident | 事故响应与冻结解除 | project-design |
| project-runbook-public-docs | 从内部文档到 Public Docs | project-design |
| project-runbook-task-lifecycle | 任务生命周期与状态闭环 | project-design |

## 常用命令

```bash
# 查看文档
cat docs-agent-index.md                    # 查看本文档
bun docs:graph                             # 查看依赖图
bun docs:impact <docId>                    # 分析变更影响

# 编辑文档
bun docs:new <docId> <title> <module>      # 创建新文档
bun docs:move <docId> <newPath>            # 移动文档
bun docs:deprecate <docId> [replacement]   # 废弃文档

# 验证和构建
bun docs:validate                          # 验证一致性
bun docs:build-all                         # 完整构建
```
