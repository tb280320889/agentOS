---
docId: guide-architecture
title: "架构概览"
module: guide
canonicalPath: /guide/architecture
status: active
owners:
  - docs-maintenance
dependsOn:
  - guide-index
description: "AgentOS 三层架构设计"
order: 3
---

# 架构概览

AgentOS 采用三层分离的架构设计，确保治理规范、工程标准和项目设计的清晰边界。

## 三层架构

```
┌──────────────────────────────────────────────────────┐
│  Layer 3: 应用层                                      │
│                                                       │
│  ┌──────────────────────────┐ ┌────────────────────┐  │
│  │  instantiation-protocol  │ │  project-design    │  │
│  │  PSP 实例化协议           │ │  项目设计文档       │  │
│  │  产出 PSP                │ │  消费 PSP 执行交付  │  │
│  └──────────────────────────┘ └────────────────────┘  │
├──────────────────────────────────────────────────────┤
│  Layer 2: 治理层                                      │
│                                                       │
│  ┌──────────────────────────┐ ┌────────────────────┐  │
│  │  governance-spec         │ │  engineering-      │  │
│  │  治理规范                │ │  standards         │  │
│  │  入口/状态/同步/权限      │ │  工程标准（跨项目） │  │
│  └──────────────────────────┘ └────────────────────┘  │
├──────────────────────────────────────────────────────┤
│  Layer 1: 实例层                                      │
│                                                       │
│  ┌──────────────────────────┐ ┌────────────────────┐  │
│  │  instance/               │ │  consolidated/     │  │
│  │  治理规范的落地实例       │ │  汇总版文档         │  │
│  └──────────────────────────┘ └────────────────────┘  │
└──────────────────────────────────────────────────────┘
```

## 核心关系

- **governance-spec/** 定义 agent 如何进入、执行、同步、完成（跨项目可复用）
- **engineering-standards/** 定义工程实践标准（跨项目可复用）
- **instantiation-protocol/** 定义如何通过结构化对话产出 PSP（上游）
- **project-design/** 定义本项目的具体设计（下游，消费 PSP）
- **instance/** 是治理规范的落地实例（可复制到任何项目）
- **consolidated/** 是汇总版文档（历史参考，非权威来源）

## 阅读顺序

### 新 Agent 进入
1. `governance-spec/README.md` — 治理规范概述
2. `governance-spec/core/02-核心资产规范.md` — 理解四层结构与核心文档
3. `governance-spec/core/03-入口链与读取顺序.md` — 知道自己该读什么
4. `governance-spec/roles/` — 找到自己的角色契约

### 深入项目设计
5. `project-design/core/01-定位与系统边界.md` — 项目职责边界
6. `project-design/architecture/01-逻辑架构总览.md` — 系统架构
7. `engineering-standards/` — 工程标准

### 深入实例化协议
8. `instantiation-protocol/core/01-定位与系统边界.md` — 协议职责边界
9. `instantiation-protocol/protocol/01-实例化生命周期.md` — PSP 生产流程
