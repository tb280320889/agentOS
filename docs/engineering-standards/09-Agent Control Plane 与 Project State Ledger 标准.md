---
docId: engineering-acp-psl
title: "ACP 与 PSL 标准"
module: engineering-standards
canonicalPath: /engineering-standards/09-Agent Control Plane 与 Project State Ledger 标准
status: active
owners:
  - docs-maintenance
dependsOn:
  - engineering-constitution
  - governance-design-spec
description: "Agent Control Plane 与 Project State Ledger 标准"
order: 9
---

# 09-治理实现标准

本标准定义本项目在治理规范（`governance-spec/`）之上的**项目级扩展**。通用规则（资产定义、入口链、Done 定义、文档同步、权限边界）请直接参阅治理规范。

## 基础规范交叉引用

| 主题 | 文件 |
|------|------|
| 四层结构与核心资产 | `governance-spec/core/02-核心资产规范.md` |
| 入口链与读取顺序 | `governance-spec/core/03-入口链与读取顺序.md` |
| 文档同步闭环 | `governance-spec/rules/01-文档同步闭环.md` |
| 状态系统与过期机制 | `governance-spec/rules/02-状态系统与过期机制.md` |
| 权限与修改边界 | `governance-spec/rules/03-权限与修改边界.md` |
| Done 定义与硬规则 | `governance-spec/rules/04-Done定义.md` |

## 项目级扩展

### E1: Internal / Public 双视图

本项目要求同一套知识资产支持两个视图：

- **Internal View**：完整上下文与治理细节（`docs/internal/`）
- **Public View**：可公开发布的教程、架构总览、FAQ（`docs/public/`）及 `docs/public/llms.txt`

Public View 的生成必须经过人工审查，不得由 agent 直接发布。

### E2: 最低门禁提升

治理规范默认门禁为 G1（状态判断）。本项目对 `instance/` 的所有更新默认要求至少 **G2**（状态判断 + 审查确认）。

### E3: 实例层目录

本项目的治理实例落地于 `instance/` 目录，包含：

- `instance/STATE.md` — 当前状态快照
- `instance/PROGRESS.md` — 历史进度
- `instance/plans/` — 活跃计划
- `instance/adr/` — 决策记录

这些是治理规范中通用定义在本项目的具象化位置，agent 进入项目后应通过 `instance/STATE.md` 了解当前盘面。
