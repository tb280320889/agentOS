---
docId: project-runbook-public-docs
title: "从内部文档到 Public Docs"
module: project-design
canonicalPath: /project-design/runbooks/06-从内部文档到Public Docs与llms导出
status: active
owners:
  - docs-maintenance
dependsOn:
  - project-runbook-aidd-to-delivery
  - governance-doc-sync
description: "文档导出运行手册"
order: 35
---

# Runbook 06：从内部文档到 Public Docs / llms.txt 导出

## 目标

把版本化内部文档导出为可发布的 Public View，同时生成面向外部 LLM 的 `llms.txt`。

## 步骤

1. 识别可公开文档集合
2. 过滤内部专有内容与运行态细节
3. 生成 `docs/public/` 站点源文件
4. 生成 `docs/public/llms.txt`
5. 进行审阅与门禁检查
6. 发布 Public Docs
7. 记录导出版本并触发索引/广播
