# AGENTS.md — 仓库控制面总入口

> **如果你是 agent，先读 `BOOT-PROMPT.md`（启动提示词），它会告诉你怎么识别意图、读什么、怎么交互。**
> 本文档是结构参考，`BOOT-PROMPT.md` 是你的操作手册。

## 1. 本仓库是什么

本文档集是一个三层分离的文档体系：

- **governance-spec/** — 治理规范（跨项目可复用：入口、状态、同步、权限）
- **engineering-standards/** — 工程标准（跨项目可复用：Monorepo、提交、质量、安全）
- **instantiation-protocol/** — PSP 实例化协议（上游：如何产出项目启动包）
- **project-design/** — 项目设计文档（下游：本项目的架构、治理流程、运行手册）
- **instance/** — 治理规范的落地实例（可复制到任何项目）

## 2. 必读顺序

### Level 1：所有 agent 必读
1. `BOOT-PROMPT.md` — 启动提示词（意图识别、读取流程、交互规则）
2. `README.md` — 仓库概述与目录结构
3. `governance-spec/README.md` — 治理规范概述
4. `instance/STATE.md` — 当前项目盘面

### Level 2：按意图读取
- 维护文档 → `governance-spec/roles/docs-maintenance.md` → 相关领域文档
- 生成 PSP → `instantiation-protocol/protocol/01-实例化生命周期.md` → 相关协议
- 查询理解 → 只读相关文档
- 规划讨论 → `instance/STATE.md` → 相关领域文档

### Level 3：按作用域读取
- 项目设计 → `project-design/core/` → `project-design/architecture/`
- 实例化协议 → `instantiation-protocol/core/` → `instantiation-protocol/protocol/`
- 工程标准 → `engineering-standards/`
- 治理详细规则 → `governance-spec/rules/`

## 3. 工作规则

### 修改前检查
- [ ] 已读 `BOOT-PROMPT.md` 并识别了意图
- [ ] 已进入 Level 2 对应角色契约或任务实体
- [ ] 已进入 Level 3 对应领域文档
- [ ] 已确认本次修改的作用域

### 完成前检查
- [ ] 文档变更已完成
- [ ] `instance/STATE.md` 已判断是否需要刷新
- [ ] `instance/PROGRESS.md` 已判断是否需要追加
- [ ] 按 `governance-spec/rules/01-文档同步闭环.md` 判断是否需要同步其他文档
- [ ] 是否需要更新 `llms.txt`
- [ ] 是否需要创建 ADR

### 修改权限
- **可直接修改**：`project-design/`、`instantiation-protocol/`、`governance-spec/`、`engineering-standards/` 下的文档、`instance/PROGRESS.md`、`instance/plans/` 状态段、`llms.txt` 草稿
- **仅起草需审批**：`AGENTS.md`（本文件）、`README.md` 的结构变更
- **禁止修改**：安全策略、权限边界、发布签名流程

## 4. Agent 角色

| 角色 | 契约文件 | 核心职责 |
|------|---------|---------|
| docs-maintenance | `governance-spec/roles/docs-maintenance.md` | 设计文档维护 |
| development | `governance-spec/roles/development.md` | 代码交付 |
| test-qa | `governance-spec/roles/test-qa.md` | 质量保障 |
| release | `governance-spec/roles/release.md` | 发布管理 |

## 5. 状态与恢复

- 当前状态：`instance/STATE.md`
- 历史进度：`instance/PROGRESS.md`
- 活跃计划：`instance/plans/`
- 决策记录：`instance/adr/`
