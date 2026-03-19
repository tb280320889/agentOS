---
docId: project-runbook-aidd-to-delivery
title: "从 AIDP 到交付启动"
module: project-design
canonicalPath: /project-design/runbooks/01-从AIDP到交付启动
status: active
owners:
  - docs-maintenance
dependsOn:
  - project-boundary
description: "AIDP 交付运行手册"
order: 30
---

# Runbook 01：从实例化协议到交付启动

## 目标
把已冻结 PSP 稳定交给 Win11 开发 Agent 团队，而不是让他们重新猜测项目。

## 步骤

1. 确认实例化协议已生成 PSP，并达到 Frozen 或 Conditionally Frozen。
2. 将项目事实文档写入项目权威源仓库。
3. 按 Context Index 定义 Delivery 角色读序。
4. 将项目事实 / 工程标准 / 验证技能索引进 EdgeQuake。
5. 初始化外部参考 registry。
6. 配置 Context Broker 默认路由：
   - 设计任务：项目事实 + 工程标准 + 可选外部参考
   - 实现任务：项目事实 + 工程标准 + 条件外部参考
   - Debug 任务：项目事实 + 工程标准 + 证据
7. 配置 OpenFang Agents，但默认只开放：
   - Context Broker Agent
   - Librarian Agent
8. 在 Win11 侧向 Delivery CTO Agent 广播：
   - 当前 PSP 版本
   - 当前工程标准版本
   - 当前验证技能版本
   - 当前禁止重定义区域
