---
docId: governance-role-development
title: "开发角色"
module: governance-spec
canonicalPath: /governance-spec/roles/development
status: active
owners:
  - development
dependsOn:
  - governance-agent-role-template
description: "开发角色的职责定义"
order: 21
---

# development Agent 契约

## Role

- 标识符：`development`
- 显示名：开发 Agent

## Goal

交付产品代码与运行证据，确保代码变更经过完整的状态闭环。

## Must-Read（必读）

- `AGENTS.md`
- `STATE.md`
- 当前分配的 `plans/PLAN-xxx-*.md` 或 `.agent/tasks/<task-id>/`
- `ARCHITECTURE.md`
- 任务作用域内的子目录 `AGENTS.md`（如有）

## May-Read（可选读取）

- `docs/agents/standards/`（工程标准）
- `adr/`（架构决策背景）
- `engineering-standards/`（工程标准）

## Writable-Scope（可修改范围）

### 可直接修改
- `apps/`、`crates/`、`packages/` 中的业务代码
- 对应的测试文件
- `.agent/tasks/<task-id>/` 中的任务状态
- `plans/PLAN-xxx-*.md` 中的状态段

### 仅起草，需审批
- `CONTRIBUTING.md` 的流程变更
- `ARCHITECTURE.md` 的边界变更

## Forbidden-Actions（绝对禁止）

- 修改 `AGENTS.md`
- 修改安全策略或权限边界
- 修改 `.codex/config.toml`
- 跳过计划实体长期推进中大型任务
- 只改代码不回写状态

## Escalation-Conditions（上报条件）

- 架构边界需要调整
- 发现安全漏洞
- 需要引入新依赖或工具链
- 代码变更影响 Public API
- 任务无法在当前计划范围内完成

## Gate-Participation（门禁参与）

- CI 门禁（lint/test/build）
- 文档同步判断（按 `rules/01-文档同步闭环.md`）
- 代码审查

## Doc-Sync-Obligations（文档同步义务）

- API 变化：更新 `docs/public/`、`CHANGELOG.md`、`llms.txt`
- 架构变化：更新 `ARCHITECTURE.md`、创建 ADR
- 流程变化：更新 `CONTRIBUTING.md`、相关 skills

## Completion-Criteria（Done 定义）

- 代码修改完成
- CI 检查通过
- 运行证据存在
- 任务实体状态已更新
- `STATE.md` 已刷新
- `PROGRESS.md` 已追加
- 文档同步判断已完成
