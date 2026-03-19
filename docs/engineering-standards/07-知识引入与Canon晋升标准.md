---
docId: engineering-knowledge-promotion
title: "知识引入与 Canon 晋升标准"
module: engineering-standards
canonicalPath: /engineering-standards/07-知识引入与Canon晋升标准
status: active
owners:
  - docs-maintenance
dependsOn:
  - engineering-constitution
description: "知识进入系统的流程"
order: 7
---

# 07-知识引入与 Canon 晋升标准

## 1. 目标

让系统持续学习，但不让 Canon 被低质量经验污染。

## 2. 输入来源

- 开发过程经验
- 事故复盘
- 官方 docs / llms.txt / MCP 更新
- benchmark 研究
- 社区高价值讨论
- 用户明确新决策

## 3. 进入流程

Capture -> Candidate -> Impact Analysis -> Proposal -> Review -> Merge -> Version -> Reindex -> Broadcast

## 4. 晋升判据

### 进入 A
当它改变当前项目事实、边界、验收、设计或工程约束。

### 进入 B-curated
当它是跨任务复用的技能、框架模式、反模式或脚手架规则。

### 进入 C
当它是跨项目长期适用的工程与治理标准。

## 5. 外部资料规则

外部官方资料默认只进入：
- registry
- candidate notes
- proposal evidence

只有被 Adopt / Adapt 批准后，才进入 B-curated 或 C。

## 6. 退役与废弃

所有被替换规则都必须：
- 标注 superseded / deprecated
- 记录替代来源
- 说明适用版本
