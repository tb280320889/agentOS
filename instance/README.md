# Agent Control Plane — 参考实例

本目录是 ACP 规范（`../governance-spec/`）的参考实现，提供可直接复制到目标项目仓库的实体模板。

## 与 governance-spec 的关系

| governance-spec 规范 | 本目录对应文件 |
|--------------|-------------|
| `governance-spec/core/02-核心资产规范.md` | `AGENTS.md`、`STATE.md`、`PROGRESS.md`、`ARCHITECTURE.md` |
| `governance-spec/core/03-入口链与读取顺序.md` | `AGENTS.md` 的 Required Reading Order |
| `governance-spec/rules/01-文档同步闭环.md` | `AGENTS.md` 的 Working Rules |
| `governance-spec/rules/04-Done定义.md` | `AGENTS.md` 的 Completion Checklist |
| `governance-spec/templates/STATE.md` | `STATE.md` |
| `governance-spec/templates/PROGRESS.md` | `PROGRESS.md` |
| `governance-spec/templates/PLAN.md` | `plans/PLAN-xxx-*.md` |
| `governance-spec/templates/ADR.md` | `adr/ADR-xxx-*.md` |

## 使用方式

1. 将本目录中的文件复制到目标项目仓库根目录
2. 按 `governance-spec/core/03-入口链与读取顺序.md` 调整读取顺序
3. 按 `governance-spec/roles/` 配置项目适用的 agent 角色契约
4. 按 `governance-spec/toolchain/01-工具链集成指南.md` 配置工具链
