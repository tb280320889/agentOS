---
docId: project-arch-openfang
title: "OpenFang 维护 Agent 编排"
module: project-design
canonicalPath: /project-design/architecture/05-OpenFang维护Agent编排设计
status: active
owners:
  - docs-maintenance
dependsOn:
  - project-arch-overview
description: "Agent 编排设计"
order: 14
---

# 05-OpenFang维护Agent编排设计

> **治理规范交叉引用**：Ledger Steward Agent 的职责细节见 `governance-spec/rules/02-状态系统与过期机制.md` 和 `governance-spec/rules/01-文档同步闭环.md`。

## 1. OpenFang 的边界定义

OpenFang 是维护与主动管理层，不是事实源。
它可以起草、巡检、提案、通知、桥接与触发 runbook，但不能绕过治理改写正式事实。

## 2. OpenFang 的横切职责

- 维护治理规范的同步健康度
- 发现代码、文档、计划、标准、Public View 之间的漂移

## 3. 推荐的 Agent 设计

- Context Broker Agent
- Librarian Agent
- Skill Curator Agent
- Standards Governor Agent
- Release Governor Agent
- Community Triage Agent
- **Ledger Steward Agent**

### Ledger Steward Agent
负责：
- 检查是否存在无计划推进的中大型任务
- 检查 `STATE.md` / `PROGRESS.md` 是否滞后
- 在 PR 中附加 sync checklist
- 在合并后驱动状态回写、索引刷新与广播建议

## 4. 调度模式

- **Event-driven**：PR、Issue、发布、事故、计划状态变化
- **Scheduled**：每日/每周状态一致性巡检
- **On-demand**：手动触发 drift audit / docs export / public build

## 5. 使用约束

- 可以自动维护计划与进度的草稿
- 不可无审批修改根治理规则与权限边界
