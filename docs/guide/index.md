---
docId: guide-index
title: "介绍"
module: guide
canonicalPath: /guide/
status: active
owners:
  - docs-maintenance
dependsOn: []
description: "AgentOS 项目概述与核心概念"
order: 1
---

# 介绍

AgentOS 是一个三层分离的 agent-first 项目治理体系。

## 核心理念

- **治理规范**：定义 agent 如何进入、执行、同步、完成（跨项目可复用）
- **工程标准**：定义工程实践标准（跨项目可复用）
- **实例化协议**：定义如何通过结构化对话产出 PSP（上游）
- **项目设计**：定义本项目的具体设计（下游，消费 PSP）

## 四层结构

### 宪法层

负责定义仓库的长期规则、边界与协作方式。

- 特点：低频更新、需审慎变更、不应被普通任务随意修改
- 典型文件：`AGENTS.md`、`CONTRIBUTING.md`、`ARCHITECTURE.md`

### 快照层

负责描述当前项目的有效状态。

- 特点：面向"现在"、只保留当前仍然有效的信息
- 典型文件：`STATE.md`

### 日志层

负责记录项目推进的历史轨迹。

- 特点：追加式、不频繁回写旧记录
- 典型文件：`PROGRESS.md`、`CHANGELOG.md`

### 决策层

负责记录"为什么这样设计"。

- 特点：面向长期稳定认知
- 典型文件：`adr/ADR-xxxx-*.md`

## 适用场景

- 需要 AI Agent 参与的项目
- 需要跨团队协作的项目
- 需要长期维护的项目
- 需要文档驱动开发的项目
