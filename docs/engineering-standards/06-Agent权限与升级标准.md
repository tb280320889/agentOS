---
docId: engineering-agent-permission
title: "Agent 权限与升级标准"
module: engineering-standards
canonicalPath: /engineering-standards/06-Agent权限与升级标准
status: active
owners:
  - docs-maintenance
dependsOn:
  - engineering-constitution
description: "Agent 权限分级与升级条件"
order: 6
---

# 06-Agent 权限与升级标准

## 1. Agent 分类

### A 类：阅读型 Agent
可检索、总结、提炼，不可写 Canon。

### B 类：提案型 Agent
可创建 branch / PR / issue / summary，不可 merge protected branch。

### C 类：执行型 Agent
可运行测试、构建、生成 evidence，不可批准例外。

### D 类：治理型 Agent
可协调审批、广播、回滚建议，但最终关键批准仍属于人类角色。

## 2. 升级条件

以下情况必须升级到 Delivery CTO 或 Founder：
- 主闭环变化
- 权威源冲突
- 跨宿主结构变更
- 公开发布
- 安全事件
- 法务/品牌/商业边界问题
- 需要违反 C 标准的例外申请

## 3. 明确禁止

任何 agent 不得：
- 直接越权修改 A/B/C 主分支
- 伪造测试证据
- 伪造用户确认
- 把临时猜测写成 Canon
- 自动接受高风险社区请求
