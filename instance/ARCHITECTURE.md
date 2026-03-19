# ARCHITECTURE.md

> 本文件为 ACP 规范的参考实例。完整架构详见 `../governance-spec/core/02-核心资产规范.md`。

## Purpose

说明项目的当前系统总览、边界和主要目录责任。

## 三层架构

```
Layer 3: 应用层
├── AIDP v4（上游 PSP 生产协议）
└── AgentOS v1.1（下游执行系统）

Layer 2: 治理层
└── ACP v1.0（独立治理内核，规范在 governance-spec/）

Layer 1: 基础设施层
├── moon（项目/任务图）
├── Changesets + release-plz（发布治理）
├── VitePress（Public Docs）
├── llms.txt（LLM 入口）
├── EdgeQuake（检索与索引）
├── Mem0（记忆与候选经验）
└── OpenFang（主动维护编排）
```

## 目录责任

| 目录 | 责任 |
|------|------|
| `governance-spec/` | ACP 独立规范（治理内核） |
| `project-design/` | AgentOS 应用层文档 |
| `instantiation-protocol/` | AIDP 应用层文档 |
| `instance/` | ACP 参考实例（本目录） |
| `core/` / `architecture/` / `governance/` | AgentOS 设计文档 |
| `engineering-standards/` | Workspace C 标准 |
| `project-design/runbooks/` | 运行手册 |
| `templates/` | AgentOS 特有模板 |
| `research/` | 研究与选型 |

## 边界规则

- `governance-spec/` 是独立规范，不依赖 AgentOS 或 AIDP
- `project-design/` 和 `instantiation-protocol/` 是应用层，引用 governance-spec 作为治理基础
- `instance/` 是参考实例，按 governance-spec 模板构建
- 各层之间的接口通过 PSP（AIDP → AgentOS）和 ACP 规范（governance-spec → 任意项目）
