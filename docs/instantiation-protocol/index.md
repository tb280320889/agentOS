---
docId: instantiation-readme
title: "实例化协议概述"
module: instantiation-protocol
canonicalPath: /instantiation-protocol/
status: active
owners:
  - docs-maintenance
dependsOn:
  []
description: "PSP 实例化协议的整体介绍"
order: 1
---

# AIDP v4.0.0 Meta：面向“项目启动文档包生产”的 AI-Driven Development Protocol

AIDP v4.0.0 Meta 不是“一个让 agent 直接去写代码的项目文档包”。
它首先是一套 **上游实例化协议**：指导一个会与用户多轮对话的 Agent System，如何把用户的最小意图、设计参考、成熟产品对标、技术约束与灰区，编译为一套 **项目启动文档包（Project Startup Packet, PSP）**。

随后，PSP 再交给下游开发 Agent 团队消费，进入真正的工程实施、验证、发布与迭代。

这意味着 v4.0.0 的第一原则是：

> **先分清“谁在生产文档包”，再分清“谁在消费文档包做开发”。**

如果这两层不分开，角色、权限、上下文、交付物、阶段和责任都会混在一起，最终让 agent 在错误的抽象层面上“合理发挥”。

---

## v4.0.0 相对 v3.1 的核心重构

### 1. 从“统一多代理工程文档系统”改为“双层系统模型”
AIDP v4 把体系显式拆成两层：

- **上游实例化层**：消费 AIDP，与用户对话，产出 PSP
- **下游开发执行层**：消费 PSP，组织开发 Agent 团队完成研发

v3.1 的问题不是缺内容，而是把“生成文档的 agent”与“根据文档开发的 agent”放进了一套近似连续的角色叙事里。v4 把这条链拆开，并给两层分别定义职责、生命周期和上下文规则。

### 2. 从“工程生命周期”改为“实例化生命周期 + 交付生命周期”双轨
v4 显式区分两种 phase：

- **实例化生命周期**：Intake → Clarification → Benchmark → Solidification → Packet Compilation → Audit/Freeze → Handoff
- **交付生命周期**：Milestone Planning → Build → Verify → Release → Operate/Iterate

AIDP 本身主要约束前一条；后一条只通过 PSP 的输出契约被启动，而不是在 AIDP 内混合编排。

### 3. 从“角色列表”改为“上游角色体系 + 下游角色拓扑接口”
上游实例化角色不再直接使用“Web Frontend Agent / Backend Agent / QA Agent”这种下游开发角色命名，而是改为更适合文档生产的角色：

- Instantiation Orchestrator
- Product Strategist
- UX Semantics Architect
- Benchmark Researcher
- Solution Architect
- Quality Governor
- Packet Auditor

下游开发角色不直接硬编码在 AIDP 内，而是通过 `output-contract/` 规定 PSP 必须产出一份 **开发 Agent 团队拓扑规范**。

### 4. 引入 agent-first 的新模块
v4 新增四类关键模块：

- `knowledge/`：机器可消费的默认决策策略、灰区分类、对标提取维度
- `output-contract/`：PSP 的固定输出契约、追溯规范、下游团队拓扑规范
- `roles/`：上游实例化角色 charter
- `templates/`：PSP 的固定模板集

### 5. 把“对标成熟产品”从模糊建议变成正式协议
v4 新增 **对标产品吸收协议**，要求上游 agent 把成熟产品的经验吸收到以下层级：

- 信息架构
- 交互语义
- 组件模式
- 视觉密度与反馈风格
- 错误恢复与安全感设计

重点不是“抄 UI”，而是把观察结果翻译为 **可执行规则**。

### 6. 把“Figma / 设计稿说明”升级为“设计语义编译”
v4 不要求项目启动前把所有页面所有 DOM 都写死，而是要求把设计输入编译成：

- 页面目标与信息架构
- 区块 / 区域结构
- 组件映射
- 状态矩阵
- Trigger → Action → Feedback 规则
- 跨端差异
- 高风险区域的细粒度说明

只有高风险区域才需要接近 DOM 级别的约束。其余部分保持受控弹性。

### 7. 把“最佳实践”从口号变成默认决策库
v4 新增 `knowledge/default-decision-policies.yaml`，要求所有“最佳实践”都落成项目可执行的默认策略，而不是留给 agent 自由解释。

---

## 端到端关系图

```mermaid
flowchart LR
    U[用户] --> I[上游实例化 Agent System
消费 AIDP]
    I --> P[项目启动文档包 PSP]
    P --> D[下游开发 Agent 团队]
    D --> C[代码 / 配置 / 测试 / 发布物]
    D --> E[验证证据 / 运行时工件 / 回写]
    E --> P
```

---

## 角色边界图

```mermaid
flowchart TD
    subgraph Meta[元层]
        M[AIDP 设计者 / 维护者]
    end

    subgraph Upstream[上游实例化层]
        O[Instantiation Orchestrator]
        PS[Product Strategist]
        UX[UX Semantics Architect]
        BR[Benchmark Researcher]
        SA[Solution Architect]
        QG[Quality Governor]
        PA[Packet Auditor]
    end

    subgraph Downstream[下游开发执行层]
        DCTO[Delivery CTO Agent]
        APP[App / UI Agents]
        PLT[Platform / Data Agents]
        QA[QA / Release / Ops Agents]
    end

    M --> O
    O --> PS
    O --> UX
    O --> BR
    O --> SA
    O --> QG
    QG --> PA
    O -->|编译| PSP[项目启动文档包 PSP]
    PSP --> DCTO
    DCTO --> APP
    DCTO --> PLT
    DCTO --> QA
```

---

## 目录

```text
aidp/
├── core/                   # 系统边界、原则、角色与工件拓扑
├── protocol/               # 实例化、澄清、对标、语义编译、冻结与治理协议
├── roles/                  # 上游实例化角色 charter
├── knowledge/              # 机器可消费的决策库与分类库
├── output-contract/        # PSP 固定输出契约、下游团队拓扑接口、追溯规则
├── templates/              # PSP 模板
├── prompts/                # 上游实例化总控与包审计提示词
├── MIGRATION-FROM-v3.1.md  # 从 v3.1 迁移说明
└── CHANGELOG.md
```

---

## 这套 AIDP 解决的根问题

这套重构不是为了让 AIDP 看起来更完整，而是为了压缩四类高频偏差：

1. **抽象层混乱**：上游生成规范的 agent 和下游执行开发的 agent 被混用
2. **灰区漂移**：默认假设、对标观察、用户确认、冻结规范没有被分层管理
3. **设计语义缺失**：Figma 被当作纯视觉素材，而不是工程输入
4. **上下文失控**：所有 agent 都读太多，或者读错层

---

## 最终成功标准

AIDP v4.0.0 Meta 算成功，不是因为它目录更多，而是因为它能让上游 agent 系统稳定做到下面三件事：

1. **用有限轮次与用户完成高价值澄清，而不是无限追问**
2. **产出一套可冻结、可追溯、可直接给下游开发 Agent 团队消费的 PSP**
3. **让下游 Agent 团队在不重新猜测产品、设计和架构的前提下开展研发**
