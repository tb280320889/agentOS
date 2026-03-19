# STATE.md

> 本文件为治理规范的参考实例。模板见 `../governance-spec/templates/STATE.md`。

## Current Phase

全量重构完成，旧残留已彻底清理

## Active Milestone

治理规范独立化 + 工程标准提升为顶层 + 术语全面清洗 + 旧文档彻底删除

## Current Priorities

1. 验证所有文档交叉引用路径正确
2. 建立 CI 自动化文档同步门禁

## Active Plans

- [PLAN-001](plans/PLAN-001-bootstrap-agent-control-plane.md) — 治理规范引导（已完成）
- [PLAN-002](plans/PLAN-002-public-docs-export.md) — Public Docs 与 llms.txt 导出管线

## Open Risks

- CI 中的文档同步门禁尚未自动化
- Public View 公开边界需要持续审查

## Recently Verified Status

- 目录结构完整性：已验证（2026-03-19）
  - governance-spec/: 19 文件
  - engineering-standards/: 9 文件
  - instantiation-protocol/: 52 文件
  - project-design/: 29 文件
  - instance/: 18 文件
  - 根目录: 5 文件（README/AGENTS/llms/llms-full + 本目录）
  - 总计: 131 文件（已删除 consolidated/ 和 AGENTOS-MANIFEST.yaml）
- 全量路径引用检查：已通过（2026-03-19）
- 全量术语清洗：已通过（2026-03-19）
  - 无 Workspace A/B/C 残留
  - 无 Hand 残留
  - 无 AgentOS/AIDP/ACP 旧术语残留
  - 无 acp-spec/control-plane/workspace-c/aidp 旧路径残留

## Documentation Debt

- project-design/contracts/ 中的 YAML 文件尚未在文档中说明
- 09-治理实现标准.md 已精简但项目特有扩展可进一步细化

## Next Recommended Actions

1. 启动 PLAN-002（Public Docs 导出管线）
2. 为后续 agent 迭代建立贡献指南

## Last Updated

- 2026-03-19
