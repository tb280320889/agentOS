---
layout: home

hero:
  name: AgentOS
  text: Agent 项目治理体系
  tagline: 三层分离的 agent-first 项目治理体系：治理规范 → 应用层 → 实例
  image:
    src: /logo.svg
    alt: AgentOS
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 在 GitHub 上查看
      link: https://github.com/tb280320889/agentOS

features:
  - icon: 📋
    title: 治理规范
    details: 跨项目可复用的 agent-first 治理体系，定义入口、状态、同步、权限
  - icon: 🔧
    title: 工程标准
    details: 跨项目可复用的工程实践标准：Monorepo、提交、质量、安全
  - icon: 🚀
    title: PSP 实例化协议
    details: 通过结构化对话产出项目启动包（Project Starter Pack）
  - icon: 📐
    title: 项目设计
    details: 本项目的具体设计：架构、治理流程、运行手册
  - icon: 🔄
    title: 文档同步闭环
    details: 确保代码变更后文档始终同步，避免文档债务
  - icon: 🤖
    title: Agent-first
    details: 为 AI Agent 优化的文档结构，支持 llms.txt 索引

---

## 架构概览

```
┌──────────────────────────────────────────────────────┐
│  Layer 3: 应用层                                      │
│                                                       │
│  ┌──────────────────────────┐ ┌────────────────────┐  │
│  │  instantiation-protocol  │ │  project-design    │  │
│  │  PSP 实例化协议           │ │  项目设计文档       │  │
│  │  产出 PSP                │ │  消费 PSP 执行交付  │  │
│  └──────────────────────────┘ └────────────────────┘  │
├──────────────────────────────────────────────────────┤
│  Layer 2: 治理层                                      │
│                                                       │
│  ┌──────────────────────────┐ ┌────────────────────┐  │
│  │  governance-spec         │ │  engineering-      │  │
│  │  治理规范                │ │  standards         │  │
│  │  入口/状态/同步/权限      │ │  工程标准（跨项目） │  │
│  └──────────────────────────┘ └────────────────────┘  │
├──────────────────────────────────────────────────────┤
│  Layer 1: 实例层                                      │
│                                                       │
│  ┌──────────────────────────┐ ┌────────────────────┐  │
│  │  instance/               │ │  consolidated/     │  │
│  │  治理规范的落地实例       │ │  汇总版文档         │  │
│  └──────────────────────────┘ └────────────────────┘  │
└──────────────────────────────────────────────────────┘
```

## 快速开始

```bash
# 克隆仓库
git clone https://github.com/tb280320889/agentOS.git
cd agentos

# 安装依赖
bun install

# 启动开发服务器（局域网访问）
bun dev

# 或直接启动局域网服务
bun serve:lan
```

## 参与贡献

欢迎贡献！请查看 [贡献指南](https://github.com/tb280320889/agentOS/blob/main/CONTRIBUTING.md) 了解详情。
