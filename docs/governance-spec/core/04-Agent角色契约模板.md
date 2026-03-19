---
docId: governance-agent-role-template
title: "Agent 角色契约模板"
module: governance-spec
canonicalPath: /governance-spec/core/04-Agent角色契约模板
status: active
owners:
  - docs-maintenance
dependsOn:
  - governance-entry-chain
description: "角色契约的标准模板"
order: 5
---

# Agent 角色契约模板

> 本规范定义每个在 ACP 下工作的 agent 必须具备的角色契约。

## 1. 为什么需要角色契约

没有显式的角色契约，agent 的边界会逐步模糊：

- 不清楚自己能改什么
- 不清楚什么场景需要上报
- 不清楚改完后要同步哪些文档
- 不清楚自己的"完成"是什么

## 2. 契约模板

每个 agent 角色必须填写以下字段：

```markdown
# [角色名] Agent 契约

## Role
- 标识符：[role-id]
- 显示名：[Human-readable name]

## Goal
[这个 agent 的核心目标，一句话]

## Must-Read（必读）
- [入口链 Level 1 文件]
- [入口链 Level 2 中与角色相关的文件]
- [入口链 Level 3 中与角色相关的领域文档]

## May-Read（可选读取）
- [扩展读取范围，按需]

## Writable-Scope（可修改范围）
- [允许直接修改的目录/文件模式]
- [允许起草但需审批的目录/文件模式]

## Forbidden-Actions（绝对禁止）
- [禁止操作 1]
- [禁止操作 2]

## Escalation-Conditions（上报条件）
- [触发上报的条件 1]
- [触发上报的条件 2]

## Gate-Participation（门禁参与）
- [参与的门禁检查 1]
- [参与的门禁检查 2]

## Doc-Sync-Obligations（文档同步义务）
- [代码变更后必须同步的文档类型]

## Completion-Criteria（Done 定义）
- [这个 agent 的完成条件 1]
- [这个 agent 的完成条件 2]
```

## 3. 预定义角色

ACP 规范提供以下预定义角色，项目可根据需要选用或扩展：

| 角色 | 文件 | 说明 |
|------|------|------|
| docs-maintenance | `roles/docs-maintenance.md` | 维护设计文档的一致性与完整性 |
| development | `roles/development.md` | 交付代码与运行证据 |
| test-qa | `roles/test-qa.md` | 质量保障与测试覆盖 |
| release | `roles/release.md` | 发布管理与公开导出 |

## 4. 如何使用

1. 项目初始化时，从 `roles/` 中选择适用的角色契约
2. 角色契约写入项目 `AGENTS.md` 的附录或 `docs/agents/roles/` 目录
3. AIDP 的 PSP-14（Dev Agent Topology）中的角色定义应引用本契约格式
4. 新 agent 进入项目时，通过 `AGENTS.md` 的入口链找到自己的角色契约
