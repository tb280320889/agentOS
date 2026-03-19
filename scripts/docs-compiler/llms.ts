/**
 * AgentOS Docs Compiler - LLMS Generator
 * 
 * 从 manifest 自动生成 llms.txt 和 llms-full.txt
 */

import * as fs from 'fs';
import * as path from 'path';
import type { DocNode } from './types';

/**
 * 生成 llms.txt（简短索引）
 */
export function generateLlmsTxt(nodes: DocNode[]): string {
  const lines: string[] = [
    '# AgentOS - Agent 项目治理体系',
    '',
    '三层分离的 agent-first 项目治理体系：治理规范 → 应用层 → 实例',
    '',
    '## 核心模块',
    '',
  ];
  
  // 按模块分组
  const modules = groupByModule(nodes);
  
  // 模块描述
  const moduleDescriptions: Record<string, string> = {
    'guide': '指南',
    'governance-spec': '治理规范（跨项目可复用：入口、状态、同步、权限）',
    'engineering-standards': '工程标准（跨项目可复用：Monorepo、提交、质量、安全）',
    'instantiation-protocol': 'PSP 实例化协议（上游：如何产出项目启动包）',
    'project-design': '项目设计文档（下游：本项目的架构、治理流程、运行手册）',
  };
  
  for (const [module, moduleNodes] of Object.entries(modules)) {
    const desc = moduleDescriptions[module] || module;
    lines.push(`- ${module}: ${desc}`);
  }
  
  lines.push('');
  lines.push('## 核心概念');
  lines.push('');
  lines.push('- 四层结构: 宪法层 → 快照层 → 日志层 → 决策层');
  lines.push('- Agent-first: 为 AI Agent 优化的文档结构');
  lines.push('- PSP: Project Starter Pack，项目启动包');
  lines.push('- 文档同步闭环: 确保代码变更后文档始终同步');
  lines.push('- 质量门禁: 证据优先于断言');
  lines.push('');
  lines.push('## 快速入口');
  lines.push('');
  
  // 关键文档
  const keyDocs = [
    'guide-index',
    'governance-readme',
    'engineering-constitution',
    'instantiation-readme',
    'project-boundary',
  ];
  
  for (const docId of keyDocs) {
    const node = nodes.find(n => n.docId === docId);
    if (node) {
      lines.push(`- [${node.title}](${node.canonicalPath})`);
    }
  }
  
  lines.push('');
  lines.push('## 文档导航');
  lines.push('');
  
  // 按模块列出关键文档
  for (const [module, moduleNodes] of Object.entries(modules)) {
    const desc = moduleDescriptions[module] || module;
    lines.push(`### ${desc}`);
    lines.push('');
    
    // 每个模块只列出前 5 个文档
    const topDocs = moduleNodes
      .filter(n => n.status === 'active')
      .sort((a, b) => (a.order || 999) - (b.order || 999))
      .slice(0, 5);
    
    for (const node of topDocs) {
      lines.push(`- [${node.title}](${node.canonicalPath})`);
    }
    
    if (moduleNodes.length > 5) {
      lines.push(`- ... 以及 ${moduleNodes.length - 5} 个其他文档`);
    }
    
    lines.push('');
  }
  
  return lines.join('\n');
}

/**
 * 生成 llms-full.txt（完整内容）
 */
export function generateLlmsFullTxt(
  nodes: DocNode[],
  docsDir: string
): string {
  const lines: string[] = [
    '# AgentOS - Agent 项目治理体系',
    '',
    '三层分离的 agent-first 项目治理体系：治理规范 → 应用层 → 实例',
    '',
    '## 架构概览',
    '',
  ];
  
  // 添加架构图
  lines.push('```');
  lines.push('┌──────────────────────────────────────────────────────┐');
  lines.push('│  Layer 3: 应用层                                      │');
  lines.push('│                                                       │');
  lines.push('│  ┌──────────────────────────┐ ┌────────────────────┐  │');
  lines.push('│  │  instantiation-protocol  │ │  project-design    │  │');
  lines.push('│  │  PSP 实例化协议           │ │  项目设计文档       │  │');
  lines.push('│  │  产出 PSP                │ │  消费 PSP 执行交付  │  │');
  lines.push('│  └──────────────────────────┘ └────────────────────┘  │');
  lines.push('├──────────────────────────────────────────────────────┤');
  lines.push('│  Layer 2: 治理层                                      │');
  lines.push('│                                                       │');
  lines.push('│  ┌──────────────────────────┐ ┌────────────────────┐  │');
  lines.push('│  │  governance-spec         │ │  engineering-      │  │');
  lines.push('│  │  治理规范                │ │  standards         │  │');
  lines.push('│  │  入口/状态/同步/权限      │ │  工程标准（跨项目） │  │');
  lines.push('│  └──────────────────────────┘ └────────────────────┘  │');
  lines.push('├──────────────────────────────────────────────────────┤');
  lines.push('│  Layer 1: 实例层                                      │');
  lines.push('│                                                       │');
  lines.push('│  ┌──────────────────────────┐ ┌────────────────────┐  │');
  lines.push('│  │  instance/               │ │  consolidated/     │  │');
  lines.push('│  │  治理规范的落地实例       │ │  汇总版文档         │  │');
  lines.push('│  └──────────────────────────┘ └────────────────────┘  │');
  lines.push('└──────────────────────────────────────────────────────┘');
  lines.push('```');
  lines.push('');
  
  // 添加四层结构说明
  lines.push('## 四层结构');
  lines.push('');
  lines.push('### 宪法层');
  lines.push('负责定义仓库的长期规则、边界与协作方式。');
  lines.push('');
  lines.push('- 特点：低频更新、需审慎变更、不应被普通任务随意修改');
  lines.push('- 典型文件：AGENTS.md、CONTRIBUTING.md、ARCHITECTURE.md');
  lines.push('');
  lines.push('### 快照层');
  lines.push('负责描述当前项目的有效状态。');
  lines.push('');
  lines.push('- 特点：面向"现在"、只保留当前仍然有效的信息');
  lines.push('- 典型文件：STATE.md');
  lines.push('');
  lines.push('### 日志层');
  lines.push('负责记录项目推进的历史轨迹。');
  lines.push('');
  lines.push('- 特点：追加式、不频繁回写旧记录');
  lines.push('- 典型文件：PROGRESS.md、CHANGELOG.md');
  lines.push('');
  lines.push('### 决策层');
  lines.push('负责记录"为什么这样设计"。');
  lines.push('');
  lines.push('- 特点：面向长期稳定认知');
  lines.push('- 典型文件：adr/ADR-xxxx-*.md');
  lines.push('');
  
  // 按模块添加文档内容
  const modules = groupByModule(nodes);
  
  for (const [module, moduleNodes] of Object.entries(modules)) {
    const sortedNodes = moduleNodes
      .filter(n => n.status === 'active')
      .sort((a, b) => (a.order || 999) - (b.order || 999));
    
    lines.push(`## ${module}`);
    lines.push('');
    
    for (const node of sortedNodes) {
      lines.push(`### ${node.title}`);
      lines.push('');
      
      if (node.description) {
        lines.push(node.description);
        lines.push('');
      }
      
      if (node.dependsOn && node.dependsOn.length > 0) {
        lines.push(`依赖: ${node.dependsOn.join(', ')}`);
        lines.push('');
      }
      
      // 尝试读取文件内容的前几行
      try {
        const filePath = path.join(docsDir, node.source + '.md');
        if (fs.existsSync(filePath)) {
          const content = fs.readFileSync(filePath, 'utf-8');
          const preview = extractPreview(content);
          if (preview) {
            lines.push(preview);
            lines.push('');
          }
        }
      } catch (error) {
        // 忽略读取错误
      }
      
      lines.push('');
    }
  }
  
  return lines.join('\n');
}

/**
 * 按模块分组
 */
function groupByModule(nodes: DocNode[]): Record<string, DocNode[]> {
  const groups: Record<string, DocNode[]> = {};
  
  for (const node of nodes) {
    if (!groups[node.module]) {
      groups[node.module] = [];
    }
    groups[node.module].push(node);
  }
  
  return groups;
}

/**
 * 提取文档预览内容
 */
function extractPreview(content: string): string {
  // 移除 frontmatter
  const withoutFrontmatter = content.replace(/^---[\s\S]*?---\n?/, '');
  
  // 获取前 3 个非空段落
  const paragraphs = withoutFrontmatter
    .split('\n\n')
    .filter(p => p.trim() && !p.trim().startsWith('#'))
    .slice(0, 3);
  
  if (paragraphs.length === 0) {
    return '';
  }
  
  // 截断到 500 字符
  let preview = paragraphs.join('\n\n');
  if (preview.length > 500) {
    preview = preview.slice(0, 500) + '...';
  }
  
  return preview;
}

/**
 * 生成 TypeScript 格式的 llms 配置
 */
export function generateLlmsFile(nodes: DocNode[]): string {
  const content = generateLlmsTxt(nodes);
  return content;
}
