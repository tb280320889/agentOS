---
docId: project-runbook-external-doc
title: "从外部文档变更到 Skill 更新"
module: project-design
canonicalPath: /project-design/runbooks/03-从外部官方文档变更到Skill更新
status: active
owners:
  - docs-maintenance
dependsOn:
  - project-runbook-aidd-to-delivery
description: "外部文档同步运行手册"
order: 32
---

# Runbook 03：从外部官方文档变更到 Skill 更新

## 目标
把官方资料变化转成受控的内部技能更新，而不是让 agent 静默漂移。

## 步骤

1. Skill Curator Agent 定期检查外部参考 registry。
2. 拉取 llms.txt / docs / MCP metadata 的 hash 或版本摘要。
3. 识别变更：
   - 无变化：结束
   - 小变化：记录日志
   - 关键变化：生成 external diff note
4. 判定 Adopt / Adapt / Reject。
5. 若需要进入内部：
   - 生成验证技能提案
   - 标出来源、版本、适用范围
6. 若变化影响当前项目事实：
   - 同时通知 Delivery CTO
   - 必要时触发项目事实变更提案
7. 合并后重新索引并广播。
