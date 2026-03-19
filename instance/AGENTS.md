# AGENTS.md — 本仓库控制面总入口

> 本文件为 ACP 规范的参考实例实现。完整规范见 `../governance-spec/`。

## Required Reading Order

### Level 1：仓库总入口（所有 agent 必读）
1. `../README.md` — 仓库概述
2. `../governance-spec/README.md` — ACP 规范概述
3. `STATE.md` — 当前项目盘面
4. `ARCHITECTURE.md` — 系统架构总览
5. `plans/` — 当前活跃计划

### Level 2：任务入口（按当前任务）
- 当前活跃 PLAN → `plans/PLAN-xxx-*.md`
- 细粒度任务 → `.agent/tasks/<task-id>/`

### Level 3：领域入口（按任务作用域）
- AgentOS 设计 → `../project-design/core/` → `../project-design/architecture/`
- AIDP 协议 → `../instantiation-protocol/core/` → `../instantiation-protocol/protocol/`
- Workspace C 标准 → `../engineering-standards/`
- ACP 详细规范 → `../governance-spec/rules/`

## Working Rules

- 中大型任务必须绑定实体计划（`plans/`）
- 完成不等于提交代码，完成等于状态闭环（详见 `../governance-spec/rules/04-Done定义.md`）
- 改动后必须判断是否同步文档（详见 `../governance-spec/rules/01-文档同步闭环.md`）
- 不得无审查修改根规则与权限边界（详见 `../governance-spec/rules/03-权限与修改边界.md`）

## Completion Checklist

任何任务完成前必须检查：
- [ ] 代码是否通过必要校验
- [ ] 计划文件是否更新
- [ ] STATE.md 是否已刷新
- [ ] PROGRESS.md 是否已追加
- [ ] 是否需要同步 docs/adr/llms.txt
- [ ] 是否需要创建 ADR

## Agent Roles

本仓库 agent 在 ACP 治理下工作，角色契约定义在 `../governance-spec/roles/`：
- docs-maintenance → `../governance-spec/roles/docs-maintenance.md`
- development → `../governance-spec/roles/development.md`
- test-qa → `../governance-spec/roles/test-qa.md`
- release → `../governance-spec/roles/release.md`
