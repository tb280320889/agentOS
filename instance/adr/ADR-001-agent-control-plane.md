# ADR-001: Introduce Agent Control Plane

## Status
Accepted

## Context
AgentOS v1.0 缺少统一必经入口、状态账本与文档同步闭环。

## Decision
引入 Agent Control Plane，要求项目维护 AGENTS / STATE / PROGRESS / plans / adr / docs 双视图。

## Consequences
- 新 Agent 更容易恢复现场
- self-improved 受到更清晰的门禁约束
- 文档与代码同步成本可工程化
