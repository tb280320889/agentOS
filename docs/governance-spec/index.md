---
docId: governance-readme
title: "治理规范概述"
module: governance-spec
canonicalPath: /governance-spec/
status: active
owners:
  - docs-maintenance
dependsOn: []
description: "治理规范的整体介绍"
order: 1
---

# ACP v1.0 — Agent Control Plane 规范

> 独立的、可被任何 agent-first 开源 monorepo 项目引用的治理规范。

## 定位

ACP 不是某个项目的附属，而是一套**独立的治理内核**。任何基于 agent 驱动的项目都可以引用 ACP 规范来建立自己的执行控制面。

- **AGENTOS** 是 ACP 的一个应用实例（下游执行系统）
- **AIDP** 的 PSP 输出必须包含 ACP 初始化规范，供下游 agent 消费

## 核心解决的问题

1. 多 agent 长期参与后，仓库状态失真、上下文断裂
2. 代码、文档、发布说明、计划记录逐步脱节
3. 新 agent 加入后无法快速恢复现场
4. 规则存在但没有稳定载体与强制经过点
5. 工程化工具齐全但缺少统一控制面

## 设计原则

| #   | 原则                    | 一句话                                                   |
| --- | ----------------------- | -------------------------------------------------------- |
| 4.1 | 单一真实来源            | 每类信息只能有一个 canonical source                      |
| 4.2 | 规则与状态分离          | 规则 = 系统如何运作（低频）；状态 = 当前进展（持续变化） |
| 4.3 | 快照/日志/计划/决策分离 | 不用一个文档试图承载所有职责                             |
| 4.4 | 任务必须有实体载体      | 超过一次提交的工作项必须挂靠任务实体                     |
| 4.5 | 完成 = 状态闭环         | 代码提交 ≠ 系统完成                                      |
| 4.6 | 入口必须强制经过        | 新 agent 必须通过固定入口感知系统存在                    |

## 文档结构

```
governance-spec/
├── README.md                          ← 本文件：规范概述
├── core/
│   ├── 01-ACP设计说明.md              ← 完整设计说明（原始文档）
│   ├── 02-核心资产规范.md             ← 系统分层与核心文档职责
│   ├── 03-入口链与读取顺序.md         ← 三级入口与必经路径
│   └── 04-Agent角色契约模板.md        ← Agent 角色契约定义模板
├── rules/
│   ├── 01-文档同步闭环.md             ← 改动后文档同步判断规则
│   ├── 02-状态系统与过期机制.md       ← 状态结构化与失效机制
│   ├── 03-权限与修改边界.md           ← 可/不可自动维护边界
│   └── 04-Done定义.md                ← 任务完成的正式定义
├── toolchain/
│   └── 01-工具链集成指南.md           ← 与 moon/Changesets/release-plz 等的关系
├── templates/
│   ├── STATE.md                       ← 状态快照模板
│   ├── PROGRESS.md                    ← 进度日志模板
│   ├── PLAN.md                        ← 计划实体模板
│   ├── ADR.md                         ← 架构决策记录模板
│   └── AGENT-ROLE.md                  ← Agent 角色契约模板
└── roles/
    ├── docs-maintenance.md            ← 文档维护 Agent 契约
    ├── development.md                 ← 开发 Agent 契约
    ├── test-qa.md                     ← 测试/质量 Agent 契约
    └── release.md                     ← 发布 Agent 契约
```

## 如何引用

任何项目在初始化时，应：

1. 将 `governance-spec/templates/` 中的模板复制到项目根目录或 `instance/`
2. 按 `core/03-入口链与读取顺序.md` 建立入口链
3. 按 `rules/` 中的规则建立治理流程
4. 从 `roles/` 中选择适用的 agent 角色契约
5. 按 `toolchain/01-工具链集成指南.md` 配置工具链

## 版本

- **v1.0**：初始独立规范，从 AgentOS v1.1 + ACP 设计说明中提取
- 维护者：docs-maintenance agent（在 ACP 治理下迭代）
