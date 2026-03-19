---
docId: instantiation-agent-topology
title: "下游开发 Agent 团队拓扑"
module: instantiation-protocol
canonicalPath: /instantiation-protocol/output-contract/02-下游开发Agent团队拓扑规范
status: active
owners:
  - docs-maintenance
dependsOn:
  - instantiation-psp-spec
description: "Agent 团队拓扑规范"
order: 21
---

# 02-下游开发 Agent 团队拓扑规范

## 2.1 目标

PSP 不仅要给下游团队"文档内容"，还要给下游团队"消费方式"。

**ACP 关联**：每个下游角色必须映射到 ACP 角色契约（详见 `governance-spec/core/04-Agent角色契约模板.md`），PSP-16 完成权限映射。

## 2.2 每个下游角色至少要定义的字段

- 角色名称
- 角色目标
- Must Read 文档
- May Read 文档
- 默认可写范围
- 禁止事项
- 必须升级的条件
- 参与哪些 Gate
- ACP 角色契约引用（→ `governance-spec/roles/` 或自定义契约）

## 2.3 推荐的基础角色层

### Delivery Orchestrator / CTO
负责项目级协调、变更 intake、里程碑与冲突升级。

### Product / UX Execution Layer
负责把 PSP 中的产品和设计语义落实到具体功能和界面。

### Platform / Data Layer
负责接口、数据、服务、系统边界和工程实现。

### Quality / Release / Ops Layer
负责验证、回归、发布、运行态安全与事故响应。

## 2.4 角色拓扑要因项目而变，而不是写死

例如：
- 单纯 Web SaaS 项目可弱化多端角色
- 强设计驱动项目应增强 Shared UX / Component System 角色
- 强数据与集成项目应增强 Platform / Data 角色
- 强发布与系统复杂度项目应增强 Release / Ops 角色

## 2.5 下游角色不得默认重新定义的内容

除非走变更治理，下游角色不得私自重写：
- 主闭环
- 首版范围
- 关键业务规则
- 关键设计语言锚点
- 数据真相源
- 验收门槛
