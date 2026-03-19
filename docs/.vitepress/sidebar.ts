/**
 * 自动生成的 VitePress Sidebar 配置
 * 
 * ⚠️ 请勿手动编辑此文件
 * 生成命令: bun docs-compiler sidebar
 */

import type { DefaultTheme } from 'vitepress'

export const sidebar: DefaultTheme.Sidebar = {
  '/guide/': [
      {
          "text": "介绍",
          "link": "/guide/"
      },
      {
          "text": "",
          "items": [
              {
                  "text": "介绍",
                  "link": "/guide/"
              }
          ],
          "collapsed": true
      },
      {
          "text": "getting-started",
          "items": [
              {
                  "text": "快速开始",
                  "link": "/guide/getting-started"
              }
          ],
          "collapsed": true
      },
      {
          "text": "架构",
          "items": [
              {
                  "text": "架构概览",
                  "link": "/guide/architecture"
              }
          ],
          "collapsed": true
      },
      {
          "text": "doc-automation",
          "items": [
              {
                  "text": "文档自动化检查",
                  "link": "/guide/doc-automation"
              }
          ],
          "collapsed": true
      }
  ],
  '/governance-spec/': [
      {
          "text": "治理规范概述",
          "link": "/governance-spec/"
      },
      {
          "text": "",
          "items": [
              {
                  "text": "治理规范概述",
                  "link": "/governance-spec/"
              }
          ],
          "collapsed": true
      },
      {
          "text": "核心",
          "items": [
              {
                  "text": "ACP 设计说明",
                  "link": "/governance-spec/core/01-ACP设计说明"
              },
              {
                  "text": "核心资产规范",
                  "link": "/governance-spec/core/02-核心资产规范"
              },
              {
                  "text": "入口链与读取顺序",
                  "link": "/governance-spec/core/03-入口链与读取顺序"
              },
              {
                  "text": "Agent 角色契约模板",
                  "link": "/governance-spec/core/04-Agent角色契约模板"
              }
          ],
          "collapsed": false
      },
      {
          "text": "规则",
          "items": [
              {
                  "text": "文档同步闭环",
                  "link": "/governance-spec/rules/01-文档同步闭环"
              },
              {
                  "text": "状态系统与过期机制",
                  "link": "/governance-spec/rules/02-状态系统与过期机制"
              },
              {
                  "text": "权限与修改边界",
                  "link": "/governance-spec/rules/03-权限与修改边界"
              },
              {
                  "text": "Done 定义",
                  "link": "/governance-spec/rules/04-Done定义"
              }
          ],
          "collapsed": true
      },
      {
          "text": "角色",
          "items": [
              {
                  "text": "文档维护角色",
                  "link": "/governance-spec/roles/docs-maintenance"
              },
              {
                  "text": "开发角色",
                  "link": "/governance-spec/roles/development"
              },
              {
                  "text": "测试 QA 角色",
                  "link": "/governance-spec/roles/test-qa"
              },
              {
                  "text": "发布角色",
                  "link": "/governance-spec/roles/release"
              }
          ],
          "collapsed": true
      },
      {
          "text": "模板",
          "items": [
              {
                  "text": "ADR 模板",
                  "link": "/governance-spec/templates/ADR"
              },
              {
                  "text": "PLAN 模板",
                  "link": "/governance-spec/templates/PLAN"
              },
              {
                  "text": "PROGRESS 模板",
                  "link": "/governance-spec/templates/PROGRESS"
              },
              {
                  "text": "STATE 模板",
                  "link": "/governance-spec/templates/STATE"
              }
          ],
          "collapsed": true
      }
  ],
  '/engineering-standards/': [
      {
          "text": "01-工程宪法",
          "items": [
              {
                  "text": "工程宪法",
                  "link": "/engineering-standards/01-工程宪法"
              }
          ],
          "collapsed": true
      },
      {
          "text": "02-Monorepo与目录标准",
          "items": [
              {
                  "text": "Monorepo 与目录标准",
                  "link": "/engineering-standards/02-Monorepo与目录标准"
              }
          ],
          "collapsed": true
      },
      {
          "text": "03-提交-PR-发布标准",
          "items": [
              {
                  "text": "提交、PR 与发布标准",
                  "link": "/engineering-standards/03-提交-PR-发布标准"
              }
          ],
          "collapsed": true
      },
      {
          "text": "04-质量门禁与证据标准",
          "items": [
              {
                  "text": "质量门禁与证据标准",
                  "link": "/engineering-standards/04-质量门禁与证据标准"
              }
          ],
          "collapsed": true
      },
      {
          "text": "05-安全与供应链标准",
          "items": [
              {
                  "text": "安全与供应链标准",
                  "link": "/engineering-standards/05-安全与供应链标准"
              }
          ],
          "collapsed": true
      },
      {
          "text": "06-Agent权限与升级标准",
          "items": [
              {
                  "text": "Agent 权限与升级标准",
                  "link": "/engineering-standards/06-Agent权限与升级标准"
              }
          ],
          "collapsed": true
      },
      {
          "text": "07-知识引入与Canon晋升标准",
          "items": [
              {
                  "text": "知识引入与 Canon 晋升标准",
                  "link": "/engineering-standards/07-知识引入与Canon晋升标准"
              }
          ],
          "collapsed": true
      },
      {
          "text": "08-开源社区运营标准",
          "items": [
              {
                  "text": "开源社区运营标准",
                  "link": "/engineering-standards/08-开源社区运营标准"
              }
          ],
          "collapsed": true
      },
      {
          "text": "09-Agent Control Plane 与 Project State Ledger 标准",
          "items": [
              {
                  "text": "ACP 与 PSL 标准",
                  "link": "/engineering-standards/09-Agent Control Plane 与 Project State Ledger 标准"
              }
          ],
          "collapsed": true
      }
  ],
  '/instantiation-protocol/': [
      {
          "text": "实例化协议概述",
          "link": "/instantiation-protocol/"
      },
      {
          "text": "",
          "items": [
              {
                  "text": "实例化协议概述",
                  "link": "/instantiation-protocol/"
              }
          ],
          "collapsed": true
      },
      {
          "text": "核心",
          "items": [
              {
                  "text": "定位与系统边界",
                  "link": "/instantiation-protocol/core/01-定位与系统边界"
              },
              {
                  "text": "核心原则与决策哲学",
                  "link": "/instantiation-protocol/core/02-核心原则与决策哲学"
              },
              {
                  "text": "角色与工件拓扑",
                  "link": "/instantiation-protocol/core/03-角色与工件拓扑"
              }
          ],
          "collapsed": false
      },
      {
          "text": "协议",
          "items": [
              {
                  "text": "实例化生命周期",
                  "link": "/instantiation-protocol/protocol/01-实例化生命周期"
              },
              {
                  "text": "多轮澄清与提问预算",
                  "link": "/instantiation-protocol/protocol/02-多轮澄清与提问预算"
              },
              {
                  "text": "灰区-默认假设-阻塞升级",
                  "link": "/instantiation-protocol/protocol/03-灰区-默认假设-阻塞升级协议"
              },
              {
                  "text": "对标产品吸收",
                  "link": "/instantiation-protocol/protocol/04-对标产品吸收协议"
              },
              {
                  "text": "设计语义编译",
                  "link": "/instantiation-protocol/protocol/05-设计语义编译协议"
              },
              {
                  "text": "输出编译与冻结",
                  "link": "/instantiation-protocol/protocol/06-输出编译与冻结协议"
              },
              {
                  "text": "上下文渐进披露",
                  "link": "/instantiation-protocol/protocol/07-上下文渐进披露协议"
              },
              {
                  "text": "冲突裁决与权威源",
                  "link": "/instantiation-protocol/protocol/08-冲突裁决与权威源协议"
              },
              {
                  "text": "版本迭代与变更治理",
                  "link": "/instantiation-protocol/protocol/09-版本迭代与变更治理协议"
              }
          ],
          "collapsed": true
      },
      {
          "text": "输出规范",
          "items": [
              {
                  "text": "项目启动文档包总规范",
                  "link": "/instantiation-protocol/output-contract/01-项目启动文档包总规范"
              },
              {
                  "text": "下游开发 Agent 团队拓扑",
                  "link": "/instantiation-protocol/output-contract/02-下游开发Agent团队拓扑规范"
              },
              {
                  "text": "文档索引与追溯规范",
                  "link": "/instantiation-protocol/output-contract/03-文档索引与追溯规范"
              },
              {
                  "text": "ACP 初始化规范",
                  "link": "/instantiation-protocol/output-contract/04-ACP初始化规范"
              }
          ],
          "collapsed": true
      }
  ],
  '/project-design/': [
      {
          "text": "核心",
          "items": [
              {
                  "text": "定位与系统边界",
                  "link": "/project-design/core/01-定位与系统边界"
              },
              {
                  "text": "闭环定义与核心原则",
                  "link": "/project-design/core/02-闭环定义与核心原则"
              },
              {
                  "text": "角色与职责拓扑",
                  "link": "/project-design/core/03-角色与职责拓扑"
              },
              {
                  "text": "权威源与工件地图",
                  "link": "/project-design/core/04-权威源与工件地图"
              }
          ],
          "collapsed": false
      },
      {
          "text": "架构",
          "items": [
              {
                  "text": "逻辑架构总览",
                  "link": "/project-design/architecture/01-逻辑架构总览"
              },
              {
                  "text": "Workspace A/B/C 与存储分层",
                  "link": "/project-design/architecture/02-Workspace-A-B-C与存储分层"
              },
              {
                  "text": "RAG 与 ContextBroker",
                  "link": "/project-design/architecture/03-RAG与ContextBroker设计"
              },
              {
                  "text": "Memory 与运行态分层",
                  "link": "/project-design/architecture/04-Memory与运行态分层"
              },
              {
                  "text": "OpenFang 维护 Agent 编排",
                  "link": "/project-design/architecture/05-OpenFang维护Agent编排设计"
              }
          ],
          "collapsed": true
      },
      {
          "text": "治理",
          "items": [
              {
                  "text": "版本治理与知识晋升",
                  "link": "/project-design/governance/01-版本治理与知识晋升"
              },
              {
                  "text": "审批门禁与回滚机制",
                  "link": "/project-design/governance/02-审批门禁与回滚机制"
              },
              {
                  "text": "安全权限与审计模型",
                  "link": "/project-design/governance/03-安全权限与审计模型"
              },
              {
                  "text": "OSS 社区与协作治理",
                  "link": "/project-design/governance/04-OSS社区与协作治理"
              }
          ],
          "collapsed": true
      },
      {
          "text": "运行手册",
          "items": [
              {
                  "text": "从 AIDP 到交付启动",
                  "link": "/project-design/runbooks/01-从AIDP到交付启动"
              },
              {
                  "text": "从经验到 Canon 升级",
                  "link": "/project-design/runbooks/02-从经验到Canon升级"
              },
              {
                  "text": "从外部文档变更到 Skill 更新",
                  "link": "/project-design/runbooks/03-从外部官方文档变更到Skill更新"
              },
              {
                  "text": "事故响应与冻结解除",
                  "link": "/project-design/runbooks/04-事故响应与冻结解除"
              },
              {
                  "text": "任务生命周期与状态闭环",
                  "link": "/project-design/runbooks/05-任务生命周期与状态闭环"
              },
              {
                  "text": "从内部文档到 Public Docs",
                  "link": "/project-design/runbooks/06-从内部文档到Public Docs与llms导出"
              }
          ],
          "collapsed": true
      },
      {
          "text": "调研",
          "items": [
              {
                  "text": "选型依据与外部能力边界",
                  "link": "/project-design/research/01-选型依据与外部能力边界"
              },
              {
                  "text": "官方参考源清单",
                  "link": "/project-design/research/02-官方参考源清单"
              }
          ],
          "collapsed": true
      }
  ],
};
