# Repository Map

> 仓库目录地图。Agent 进入项目后按此了解各目录的责任。

## 三层架构目录

### governance-spec/ — ACP 独立规范

| 目录 | 责任 |
|------|------|
| `governance-spec/core/` | ACP 核心设计（设计说明、资产规范、入口链、角色契约） |
| `governance-spec/rules/` | 治理规则（文档同步、状态系统、权限边界、Done 定义） |
| `governance-spec/toolchain/` | 工具链集成指南 |
| `governance-spec/templates/` | 统一模板集 |
| `governance-spec/roles/` | Agent 角色契约 |

### project-design/ — AgentOS 应用层

| 目录 | 责任 |
|------|------|
| `project-design/core/` | 定位、闭环、角色、权威源 |
| `project-design/architecture/` | 逻辑架构、存储分层、RAG、Memory、OpenFang |
| `project-design/governance/` | 版本治理、审批门禁、安全权限、OSS |
| `engineering-standards/` | Workspace C 标准（01 至 09-治理实现标准.md） |
| `project-design/runbooks/` | 运行手册 |
| `project-design/templates/` | AgentOS 特有模板 |
| `project-design/research/` | 研究与选型 |

### instantiation-protocol/ — AIDP 应用层

| 目录 | 责任 |
|------|------|
| `instantiation-protocol/core/` | 定位、原则、角色拓扑 |
| `instantiation-protocol/protocol/` | 实例化生命周期等协议 |
| `instantiation-protocol/output-contract/` | PSP 输出规范（含 ACP 初始化） |
| `instantiation-protocol/roles/` | 上游角色定义 |
| `instantiation-protocol/templates/` | PSP 模板 |
| `instantiation-protocol/prompts/` | 实例化提示词 |

### instance/ — ACP 参考实例

| 文件 | 责任 |
|------|------|
| `AGENTS.md` | Agent 总入口 |
| `STATE.md` | 项目状态快照 |
| `PROGRESS.md` | 进度日志 |
| `ARCHITECTURE.md` | 系统架构 |
| `plans/` | 计划实体 |
| `adr/` | 架构决策记录 |
| `docs/` | 详细文档（agents/public） |

## 关键入口文件

| 文件 | 用途 |
|------|------|
| `README.md` | 仓库概述与目录结构 |
| `AGENTS.md` | Agent 总入口与工作规则 |
| `governance-spec/README.md` | ACP 规范概述 |
| `governance-spec/core/02-核心资产规范.md` | 四层结构与核心文档 |
| `AGENTOS-v1.1.0-complete.md` | AgentOS 汇总版 |
| `AIDP-v4.0.0-complete.md` | AIDP 汇总版 |
