# docs/agents/ — Agent 详细规则文档

> 本目录为 ACP 规范中 `docs/agents/` 的参考实例。ACP 规范见 `../../governance-spec/`。

## 目录内容

| 文件 | 说明 |
|------|------|
| `repo-map.md` | 仓库目录地图与责任说明 |
| `state-spec.md` | STATE.md / PROGRESS.md 使用规范 |
| `release-policy.md` | 发布策略与流程 |
| `standards/` | 工程标准（引用 ../../engineering-standards/） |
| `runbooks/` | 运行手册（引用 ../../project-design/runbooks/） |
| `guides/` | 使用指南 |

## 与 governance-spec 的关系

本目录中的详细规则应引用 `governance-spec/` 中的规范，不重复定义：

- 入口链 → `governance-spec/core/03-入口链与读取顺序.md`
- 文档同步 → `governance-spec/rules/01-文档同步闭环.md`
- 状态系统 → `governance-spec/rules/02-状态系统与过期机制.md`
- 权限边界 → `governance-spec/rules/03-权限与修改边界.md`
- Done 定义 → `governance-spec/rules/04-Done定义.md`
- Agent 角色 → `governance-spec/roles/`
