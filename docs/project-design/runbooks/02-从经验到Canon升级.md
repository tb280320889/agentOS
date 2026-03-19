---
docId: project-runbook-canon
title: "从经验到 Canon 升级"
module: project-design
canonicalPath: /project-design/runbooks/02-从经验到Canon升级
status: active
owners:
  - docs-maintenance
dependsOn:
  - project-runbook-aidd-to-delivery
description: "Canon 升级运行手册"
order: 31
---

# Runbook 02：从经验到正式事实升级

## 目标
把开发中的真实经验，稳定地转成项目事实 / 工程标准 / 验证技能的正式规则。

## 步骤

1. Delivery Agent 提交 experience entry。
2. Experience intake 写入 Mem0，记录 event_id。
3. 等待 Mem0 enrich 完成或轮询事件状态。
4. Librarian Agent 读取新记忆并分类：
   - observation
   - repeatable pattern
   - policy candidate
   - deprecated
5. 形成 candidate draft。
6. 做 impact analysis，决定目标层：
   - 项目事实
   - 验证技能
   - 工程标准
7. 生成 Proposal PR / ADR。
8. 通过审批门禁。
9. 合并并打版本。
10. 触发 EdgeQuake reindex。
11. 向 Win11 开发 Agent 团队广播新版本。
