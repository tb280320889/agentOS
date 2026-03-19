---
docId: project-arch-workspace
title: "Workspace A/B/C 与存储分层"
module: project-design
canonicalPath: /project-design/architecture/02-Workspace-A-B-C与存储分层
status: active
owners:
  - docs-maintenance
dependsOn:
  - project-arch-overview
description: "存储架构设计"
order: 11
---

# 02-事实层与存储分层

> **治理规范交叉引用**：治理规范的核心资产规范详见 `governance-spec/core/02-核心资产规范.md`。本文档聚焦本项目的存储分层。

## 1. 事实层 + 控制面 + 运行态存储

### 项目事实（Project Canon）
项目事实权威。回答"这个项目当前是什么"。

### 外部参考（External References）
官方 llms.txt / docs / examples / MCP，默认只做参考。

### 验证技能（Verified Skills）
经过验证与晋升的内部技能。

### 工程标准（Engineering Standards）
长期稳定的工程标准。详见 `engineering-standards/`。

### 治理规范
执行入口、状态账本、计划实体、文档同步与公开导出控制面。详见 `governance-spec/`。

### 运行态存储 1：Mem0
个体偏好、会话连续性、候选经验 inbox。

### 运行态存储 2：OpenFang Runtime
巡检、调度、PR 草稿、广播、外部变化监测。

## 2. 治理规范在存储分层中的位置

治理规范的核心资产（AGENTS.md、STATE.md、PROGRESS.md、plans/、adr/ 等）的详细规范见 `governance-spec/core/02-核心资产规范.md`。

在存储映射中，治理规范资产作为 Git 管理仓库的一部分，被 EdgeQuake 建立索引，供 Delivery Agents 优先读取。

## 3. 推荐存储映射

- 正式权威：Git 管理仓库
- 检索入口：EdgeQuake 对项目事实/验证技能/工程标准/治理规范建索引
- 记忆与候选：Mem0
- 维护编排：OpenFang Runtime

## 4. 为什么治理规范必须进入 EdgeQuake

因为 Agent 最常犯的错误不是"没读到某段知识"，而是"没恢复到当前盘面"。
因此 AGENTS / STATE / 当前计划 / ADR 必须成为高优先级索引对象。

## 5. 默认访问策略

- Delivery Agents 默认读项目事实 + 工程标准 + 治理规范
- 需要时再显式扩展到验证技能或外部参考
- Mem0 与 Runtime 信息默认只作为候选参考，不具有最终裁决权
