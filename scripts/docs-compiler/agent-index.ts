/**
 * AgentOS Docs Compiler - Agent Index Generator
 * 
 * 生成 Agent 专用的精简索引，不包含 frontmatter
 * 用于 Agent 快速了解文档结构，节省 token
 */

import * as fs from 'fs';
import * as path from 'path';
import { manifest, getDocById, getDocsByModule } from './manifest';
import type { DocNode } from './types';

// 使用相对路径，确保跨平台兼容
const PROJECT_ROOT = path.resolve(__dirname, '../..');

/**
 * 生成 Agent 专用的精简索引
 */
export function generateAgentIndex(): string {
  const lines: string[] = [
    '# AgentOS 文档索引',
    '',
    '> 本文档由 docs-compiler 自动生成，Agent 快速参考用',
    '',
    '## 模块结构',
    '',
  ];
  
  // 按模块分组
  const modules = ['guide', 'governance-spec', 'engineering-standards', 'instantiation-protocol', 'project-design'];
  
  for (const module of modules) {
    const docs = getDocsByModule(module);
    const activeDocs = docs.filter(d => d.status === 'active').sort((a, b) => (a.order || 999) - (b.order || 999));
    
    if (activeDocs.length === 0) continue;
    
    lines.push(`### ${module}`);
    lines.push('');
    
    for (const doc of activeDocs) {
      lines.push(`- **${doc.docId}**: ${doc.title} → \`${doc.canonicalPath}\``);
      
      if (doc.dependsOn && doc.dependsOn.length > 0) {
        lines.push(`  - 依赖: ${doc.dependsOn.join(', ')}`);
      }
    }
    
    lines.push('');
  }
  
  // 添加快速查询表
  lines.push('## 快速查询');
  lines.push('');
  lines.push('| docId | 标题 | 模块 |');
  lines.push('|-------|------|------|');
  
  const allDocs = manifest.filter(d => d.status === 'active').sort((a, b) => a.docId.localeCompare(b.docId));
  for (const doc of allDocs) {
    lines.push(`| ${doc.docId} | ${doc.title} | ${doc.module} |`);
  }
  
  lines.push('');
  lines.push('## 常用命令');
  lines.push('');
  lines.push('```bash');
  lines.push('# 查看文档');
  lines.push('cat docs-agent-index.md                    # 查看本文档');
  lines.push('bun docs:graph                             # 查看依赖图');
  lines.push('bun docs:impact <docId>                    # 分析变更影响');
  lines.push('');
  lines.push('# 编辑文档');
  lines.push('bun docs:new <docId> <title> <module>      # 创建新文档');
  lines.push('bun docs:move <docId> <newPath>            # 移动文档');
  lines.push('bun docs:deprecate <docId> [replacement]   # 废弃文档');
  lines.push('');
  lines.push('# 验证和构建');
  lines.push('bun docs:validate                          # 验证一致性');
  lines.push('bun docs:build-all                         # 完整构建');
  lines.push('```');
  
  return lines.join('\n');
}

/**
 * 生成无 frontmatter 的文档内容预览
 */
export function generateDocPreview(docId: string, maxLines: number = 20): string {
  const doc = getDocById(docId);
  if (!doc) {
    return `Document not found: ${docId}`;
  }
  
  const filePath = path.join(PROJECT_ROOT, 'docs', doc.source);
  
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    
    // 移除 frontmatter
    const frontmatterEnd = content.indexOf('---', 4);
    const withoutFrontmatter = frontmatterEnd > 0 ? content.slice(frontmatterEnd + 3).trim() : content;
    
    // 取前 N 行
    const lines = withoutFrontmatter.split('\n').slice(0, maxLines);
    
    let result = `# ${doc.title}\n`;
    result += `docId: ${doc.docId}\n`;
    result += `module: ${doc.module}\n`;
    result += `path: ${doc.canonicalPath}\n`;
    
    if (doc.dependsOn && doc.dependsOn.length > 0) {
      result += `dependsOn: ${doc.dependsOn.join(', ')}\n`;
    }
    
    result += '\n---\n\n';
    result += lines.join('\n');
    
    if (withoutFrontmatter.split('\n').length > maxLines) {
      result += '\n\n... (truncated)';
    }
    
    return result;
  } catch (error) {
    return `Error reading document: ${error}`;
  }
}

// CLI 入口
const command = process.argv[2];

switch (command) {
  case 'index':
    console.log(generateAgentIndex());
    break;
  
  case 'preview': {
    const docId = process.argv[3];
    if (!docId) {
      console.log('Usage: bun docs:index preview <docId>');
      process.exit(1);
    }
    console.log(generateDocPreview(docId));
    break;
  }
  
  default:
    console.log('Agent Index Generator');
    console.log('');
    console.log('Commands:');
    console.log('  index    Generate agent index');
    console.log('  preview  Preview document without frontmatter');
    console.log('');
    console.log('Usage:');
    console.log('  bun docs:index index');
    console.log('  bun docs:index preview <docId>');
    break;
}
