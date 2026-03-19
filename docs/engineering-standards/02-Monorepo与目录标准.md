---
docId: engineering-monorepo
title: "Monorepo 与目录标准"
module: engineering-standards
canonicalPath: /engineering-standards/02-Monorepo与目录标准
status: active
owners:
  - docs-maintenance
dependsOn:
  - engineering-constitution
description: "Monorepo 结构与目录规范"
order: 2
---

# 02-Monorepo 与目录标准

## 1. 目标

适用于你当前偏好的跨端与多语言栈：
- SvelteKit
- Tauri 2
- WXT
- Axum
- libSQL / SQLite / SurrealDB / Postgres
- Moonrepo

## 2. 推荐顶层结构

```text
repo/
├── apps/
│   ├── web/            # SvelteKit
│   ├── desktop/        # Tauri app shell
│   ├── extension/      # WXT
│   └── api/            # Axum service entry or gateway
├── packages/
│   ├── ui/
│   ├── config/
│   ├── schemas/
│   ├── sdk/
│   ├── design-tokens/
│   └── tooling/
├── crates/
│   ├── core/
│   ├── domain/
│   ├── data/
│   ├── service/
│   └── cli/
├── docs/
├── standards/
├── prompts/
├── scripts/
├── .github/
└── .moon/
```

## 3. 边界规则

### apps
放最终可运行入口，不放高复用业务核心。

### packages
放 TS/JS 可复用模块，不放宿主专有逻辑。

### crates
放 Rust 逻辑，不直接让 UI 宿主跨层调用内部私有 crate。

### docs / standards
必须与代码同仓，和版本同步演进。

## 4. 依赖方向

推荐默认方向：

- apps -> packages / crates public API
- packages 不依赖 apps
- crates 内部依赖必须按层流动：core -> domain -> data -> service -> app entry
- 不允许 UI 组件直接依赖底层数据驱动细节
- 不允许 extension / desktop / web 在宿主差异外随意复制核心业务逻辑

## 5. moonrepo 规则

- 每个 project 明确 owner / language / task set
- 统一 task 名称：`lint`, `typecheck`, `test`, `build`, `dev`, `smoke`
- 缓存策略写在 moon，而不是由 agent 临时猜
- 对 Rust、Node、pnpm、cargo 等工具链统一声明，不让不同 agent 各自拼装
