---
docId: governance-done-definition
title: "Done 定义"
module: governance-spec
canonicalPath: /governance-spec/rules/04-Done定义
status: active
owners:
  - docs-maintenance
dependsOn:
  - governance-core-asset-spec
description: "任务完成的标准定义"
order: 13
---

# Done 定义与最小执行规则

> 本规范定义任务完成的正式条件与必须执行的硬规则。

## 1. 完成定义

任务完成 **不等于** 代码提交。完成至少包含：

| # | 条件 | 说明 |
|---|------|------|
| 1 | 代码修改完成 | 功能实现或修复完成 |
| 2 | 必要校验通过 | lint、test、build 等 CI 检查通过 |
| 3 | 任务实体状态更新完成 | 对应的 plan 或 task 状态已更新 |
| 4 | STATE.md 已反映当前真相 | 快照层与代码状态一致 |
| 5 | PROGRESS.md 已追加记录 | 历史层已记录本次变更 |
| 6 | 需要同步的文档已更新 | 按 `rules/01-文档同步闭环.md` 判断 |
| 7 | 如涉及重要决策，ADR 已补充 | 按 ADR 触发条件判断 |

若上述任一项缺失，则任务只算 **"代码已提交"**，不算 **"系统已完成"**。

## 2. 最小执行规则（硬规则）

为保证体系真正落地，至少应执行以下六条硬规则：

| 规则 | 内容 |
|------|------|
| R1 | 任何中大型任务必须挂靠一个计划实体 |
| R2 | 任何代码变更必须判断是否需要同步文档、状态与决策记录 |
| R3 | 主分支只接受状态一致的提交 |
| R4 | 未更新状态载体的任务，不算完成 |
| R5 | 新增 agent 必须先经过 AGENTS.md → STATE.md → task entry → domain entry 的入口链路 |
| R6 | 旧状态必须有失效机制，过期状态必须刷新或废弃 |
