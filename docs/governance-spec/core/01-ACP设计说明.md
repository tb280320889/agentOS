---
docId: governance-design-spec
title: "ACP 设计说明"
module: governance-spec
canonicalPath: /governance-spec/core/01-ACP设计说明
status: active
owners:
  - docs-maintenance
dependsOn:
  - governance-readme
description: "Agent Control Plane 的设计理念"
order: 2
---

# Agent Control Plane 设计说明

> 本文件为 ACP 规范的完整设计原文，是所有子规范的权威来源。

## 1. 文档目标

本文定义一套适用于 agent-first 开源 monorepo 的治理体系，用于解决以下问题：

- 多个 agent 长期参与维护后，仓库状态失真、上下文断裂、重复劳动
- 代码、文档、发布说明、计划记录逐步脱节
- 新加入的 agent 或维护者无法快速恢复现场
- 规则存在，但没有稳定载体与强制经过点，最终失效
- 工程化工具齐全，但缺少统一控制面，仓库逐步演化为松散工具集合

本文目标不是定义某个单独工具的配置，而是定义一个 **可执行、可审计、可恢复、可持续迭代** 的仓库操作系统。

## 2. 适用范围

本设计适用于具备以下特征的项目：

- monorepo
- 多技术栈并存，例如 Tauri / Rust / Axum / SvelteKit / TypeScript
- 以 moon 或类似系统统一任务与项目图管理
- 长期依赖 agent loop 参与研发、文档维护、发布治理
- 面向 OSS 协作，存在外部贡献者、自动化机器人、多个维护者
- 同时需要服务人类维护者与 LLM/agent 的知识入口

## 3. 总体命名

### 3.1 整体体系名称

**Agent Control Plane**

定义：仓库中负责规则、入口、状态、流程约束、恢复机制、任务跟踪与协作控制的总体系。

它不是业务功能的一部分，而是整个项目如何被安全驱动、持续维护、正确演进的控制面。

### 3.2 状态与跟踪子系统名称

**Project State Ledger**

定义：项目状态、任务进度、执行记录、阶段快照与恢复信息的文档账本系统。

它不负责定义规则本身，而负责承载当前盘面与项目推进过程中的可追溯状态。

## 4. 设计原则

详见 `core/` 目录下的子文档，本文仅列出原则标题：

- 4.1 单一真实来源（单一真实来源 per 信息类型）
- 4.2 规则与状态分离
- 4.3 快照、日志、计划、决策分离
- 4.4 任务必须有实体载体
- 4.5 完成的定义必须包含状态闭环
- 4.6 入口必须强制经过

## 5-18. 详细内容

本文档的详细内容已拆分为以下独立子规范：

| 原始章节 | 拆分后位置 |
|----------|-----------|
| §5 系统分层 | `core/02-核心资产规范.md` |
| §6 文件与目录结构 | `core/02-核心资产规范.md` |
| §7 核心文档职责 | `core/02-核心资产规范.md` |
| §8 状态系统设计 | `rules/02-状态系统与过期机制.md` |
| §9 必经入口设计 | `core/03-入口链与读取顺序.md` |
| §10 文档同步闭环 | `rules/01-文档同步闭环.md` |
| §11 完成定义 | `rules/04-Done定义.md` |
| §12 与 monorepo 工具链的关系 | `toolchain/01-工具链集成指南.md` |
| §13 llms.txt 的定位 | `toolchain/01-工具链集成指南.md` |
| §14 权限与修改边界 | `rules/03-权限与修改边界.md` |
| §15 最小执行规则 | `rules/04-Done定义.md` |
| §16 推荐模板 | `templates/` 目录 |
| §17 维护节奏建议 | `rules/01-文档同步闭环.md` |

## 18. 最终结论

本设计将仓库治理拆分为：

- **Agent Control Plane**：整体规则、入口、状态、协作与恢复体系
- **Project State Ledger**：状态快照、进度账本、任务实体与决策记录系统

其核心不是"多写文档"，而是建立一个：

- 可被任何新 agent 感知
- 可随任务持续更新
- 可从失去上下文后恢复
- 可审计每次状态变化
- 可防止代码、文档、发布、计划脱节

的仓库控制系统。

**一句话概括：把规则和状态分开，把快照和历史分开，把任务和决策分开，把入口和执行分开。**

## 19. 推荐开源工具链

详见 `toolchain/01-工具链集成指南.md`。

核心工具：moon + Changesets + release-plz + VitePress + llms.txt

最小可用补充：cargo-dist + Renovate + actionlint + lychee + cargo-deny

OSS 强化补充：OpenSSF Scorecard + pre-commit + cosign / Sigstore
