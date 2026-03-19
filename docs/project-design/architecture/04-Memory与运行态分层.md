---
docId: project-arch-memory
title: "Memory 与运行态分层"
module: project-design
canonicalPath: /project-design/architecture/04-Memory与运行态分层
status: active
owners:
  - docs-maintenance
dependsOn:
  - project-arch-overview
description: "Memory 架构设计"
order: 13
---

# 04-Memory与运行态分层

## 1. 为什么同时需要 Mem0、OpenFang Runtime 与治理规范

- **Mem0**：存候选经验、偏好、跨会话连续性
- **OpenFang Runtime**：做主动巡检、编排、提案与通知
- **治理规范**：存当前执行控制资产与状态账本

三者都重要，但权力不同。

## 2. 治理规范与 Memory 的关系

- Mem0 可以提示"可能需要更新 STATE / plan / docs"
- 但只有治理规范中的版本化文档才构成正式当前状态
- 候选经验必须先进入提案，再决定是否写回工程标准 / 验证技能 / 文档

## 3. 经验进入治理规范的典型场景

1. 重复 incident 触发 runbook 改进
2. 多次社区问答沉淀为 FAQ / Public Docs
3. 新的交付流程形成稳定模式，进入工程标准与治理模板

## 4. 记忆退役规则

当候选经验已被正式晋升，Mem0 中旧的草稿性记忆应降权或标记为已吸收，避免重复干扰检索。
