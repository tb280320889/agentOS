---
docId: project-arch-rag
title: "RAG 与 ContextBroker"
module: project-design
canonicalPath: /project-design/architecture/03-RAG与ContextBroker设计
status: active
owners:
  - docs-maintenance
dependsOn:
  - project-arch-overview
description: "RAG 架构设计"
order: 12
---

# 03-RAG与ContextBroker设计

## 1. 为什么需要治理规范 + Context Broker 双层

仅靠 RAG 不能保证 Agent 先读当前状态。
因此把检索分成两步：

1. **控制面预读取**：先读 AGENTS / STATE / 当前计划
2. **任务型检索**：再由 Context Broker 去项目事实/验证技能/工程标准/证据中拉取补充上下文

## 2. Context Broker 的职责

- 强制预读取治理规范
- 根据任务类型生成查询配方
- 控制跨事实层检索范围
- 输出当前盘面 + 任务上下文 + 事实依据三段式结果

## 3. 强制预读取序列

1. `instance/AGENTS.md`
2. `instance/STATE.md`
3. 当前激活的 `plans/PLAN-*.md`
4. `instance/ARCHITECTURE.md`
5. 再检索项目事实 / 工程标准 / 验证技能 / 证据

## 4. 推荐查询配方

### 方案设计类任务
治理规范 → 项目事实 → 工程标准 → 验证技能 → 相关 ADR

### 局部编码类任务
治理规范 → 当前计划 → 项目事实 → 局部证据 → 工程标准中相关条目

### Debug / Incident 类任务
治理规范 → 当前状态与活跃风险 → 运行证据 → 项目事实 → 工程标准

### 标准演进 / 规范起草类任务
治理规范 → 工程标准 → 相关 ADR → 外部参考 / 验证技能 → 历史进度记录

## 5. 输出格式要求

每次检索输出至少要显式给出：
- 当前盘面摘要
- 当前任务实体与状态
- 事实依据来源
- 风险与未决问题
