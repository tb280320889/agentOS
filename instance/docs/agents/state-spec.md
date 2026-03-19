# State Specification

> 本规范定义 STATE.md 和 PROGRESS.md 在本项目中的使用方式。ACP 规范见 `../../governance-spec/rules/02-状态系统与过期机制.md`。

## STATE.md

- 位置：`instance/STATE.md`
- 更新频率：每次主分支合并后或任务状态变化时
- 负责角色：所有 agent（按角色提交相关状态段）
- 模板：`../../governance-spec/templates/STATE.md`

### 使用规则

1. STATE.md 是快照，不是日志。只保留当前有效信息。
2. 旧信息必须迁移到 PROGRESS.md 或 plans/ 中。
3. 每次更新后必须填写 Last updated 字段。
4. 所有 agent 读取 STATE.md 后必须判断信息是否仍可信。

## PROGRESS.md

- 位置：`instance/PROGRESS.md`
- 更新频率：每次任务完成时
- 负责角色：任务完成的 agent 自行追加
- 模板：`../../governance-spec/templates/PROGRESS.md`

### 使用规则

1. PROGRESS.md 是追加式日志，不反复重写历史。
2. 每条记录包含：Task、Scope、Result、Risks、Links。
3. 用于回溯项目演进脉络，帮助新 agent 恢复现场。

## 状态过期机制

所有状态文档必须标明：最近更新时间、适用范围、验证方式、失效周期、责任主体。详见 `../../governance-spec/rules/02-状态系统与过期机制.md`。
