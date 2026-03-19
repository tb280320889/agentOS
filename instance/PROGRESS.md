# PROGRESS.md

> 本文件为治理规范的参考实例。模板见 `../governance-spec/templates/PROGRESS.md`。

## 2026-03-19（全量重构 v3 — 术语清洗与旧残留清理）

- Task: 全量术语清洗 + 旧文档彻底删除
- Scope: 全仓库（131 文件）
- Result:
  - project-design/core/ 全部 4 个文件重写：Workspace A/B/C → 语义名
  - project-design/architecture/ 全部 5 个文件重写：Hand → Agent，术语统一
  - project-design/governance/ 全部 4 个文件重写：旧术语清理
  - project-design/runbooks/ 全部 6 个文件重写：旧术语清理
  - engineering-standards/09-治理实现标准精简：消除与 governance-spec 重复
  - governance-spec/rules/03 旧术语修复
  - 删除 consolidated/（2 文件）和 AGENTOS-MANIFEST.yaml
  - 全量术语残留检查通过
- Final state: 131 文件，零旧术语残留

## 2026-03-19（全量重构 v2 — 目录重命名）

- Task: 全量目录重命名 + 结构性重构
- Result: 6 个目录迁移，文件重命名，134 文件路径引用修复

## 2026-03-19（全量重构 v1 — 结构搬迁）

- Task: 全量目录迁移
- Result: 8 个根目录移入对应位置

## 2026-03-19（治理规范独立化）

- Task: 治理规范独立化 + 三层分离
- Result: governance-spec/ 19 文件，PSP-16 模板，instance 全部重写

## 2026-03-19（初始）

- Task: 将 Agent Control Plane 融入 v1.1
- Result: 完成文档包与 ACP 实体模板
