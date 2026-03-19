---
docId: guide-getting-started
title: "快速开始"
module: guide
canonicalPath: /guide/getting-started
status: active
owners:
  - docs-maintenance
dependsOn:
  - guide-index
description: "如何开始使用 AgentOS"
order: 2
---

# 快速开始

## 环境要求

- Node.js >= 18
- Bun >= 1.1.0

## 安装

```bash
# 克隆仓库
git clone https://github.com/your-org/agentos.git
cd agentos

# 安装依赖
bun install
```

## 本地开发

```bash
# 启动开发服务器
bun dev

# 访问 http://localhost:4173
```

## 局域网访问

```bash
# 启动局域网服务
bun serve:lan

# 在同一局域网内的设备访问
# http://<your-mac-mini-ip>:4173
```

## 文档结构

```
docs/
├── guide/                    # 指南
├── governance-spec/          # 治理规范
├── engineering-standards/    # 工程标准
├── instantiation-protocol/   # 实例化协议
└── project-design/           # 项目设计
```

## 版本管理

```bash
# 添加变更记录
bun changeset

# 更新版本
bun version

# 构建并发布
bun release
```

## 下一步

- [架构概览](/guide/architecture)
- [四层结构](/guide/four-layers)
- [Agent 角色](/guide/agent-roles)
