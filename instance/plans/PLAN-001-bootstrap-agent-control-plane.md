# PLAN-001 Bootstrap Agent Control Plane

## Objective

把 ACP 作为项目执行控制面落入仓库，并完成 ACP 独立化重构。

## Why now

v1.0 缺少统一入口、状态账本、文档同步闭环。v1.1 引入 ACP 后，需将其独立为可复用规范。

## Scope

- AGENTS.md / STATE.md / PROGRESS.md / ARCHITECTURE.md
- plans/ / adr/
- docs/agents/ / docs/public/
- governance-spec/ 独立规范包
- AIDP PSP-16 ACP 初始化规范对接

## Out of scope

- CI 自动化门禁（见 PLAN-002）
- VitePress 站点化
- 实际代码仓库集成

## Steps

- [x] 创建 instance/ 模板目录
- [x] 创建 governance-spec/ 独立规范包
- [x] 重写根 AGENTS.md 和 README.md
- [x] AgentOS 文档添加 ACP 交叉引用
- [x] AIDP 新增 PSP-16 模板和输出合约
- [x] instance/ 对齐 governance-spec

## Current Status

Completed

## Risks

- CI 中的文档同步门禁尚未自动化
- Public View 公开边界需要持续审查

## Decisions Needed

- 无

## Exit Criteria

- governance-spec/ 包含完整的 ACP 独立规范
- 根 AGENTS.md 和 README.md 反映三层分离架构
- AgentOS 文档不再重复 ACP 细节
- AIDP PSP 输出包含 ACP 初始化规范
- instance/ 作为参考实例与 governance-spec 一致

## Links

- `governance-spec/README.md`
- `instance/AGENTS.md`
- `instance/STATE.md`
- `instance/PROGRESS.md`
