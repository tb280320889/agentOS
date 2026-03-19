/**
 * AgentOS Docs Compiler - Frontmatter Parser
 * 
 * 解析和验证文档的 frontmatter 元数据
 */

import * as fs from 'fs';
import * as path from 'path';
import type { DocFrontmatter, DocNode, CompilerError, CompilerWarning } from './types';

/**
 * 解析单个 markdown 文件的 frontmatter
 */
export function parseFrontmatter(filePath: string): {
  frontmatter: DocFrontmatter | null;
  content: string;
  errors: CompilerError[];
  warnings: CompilerWarning[];
} {
  const errors: CompilerError[] = [];
  const warnings: CompilerWarning[] = [];
  
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const { data, content: body } = parseYamlFrontmatter(content);
    
    // 检查必需字段
    if (!data.docId) {
      errors.push({
        type: 'invalid-frontmatter',
        file: filePath,
        message: 'Missing required field: docId',
      });
    }
    
    if (!data.title) {
      errors.push({
        type: 'invalid-frontmatter',
        file: filePath,
        message: 'Missing required field: title',
      });
    }
    
    if (!data.module) {
      errors.push({
        type: 'invalid-frontmatter',
        file: filePath,
        message: 'Missing required field: module',
      });
    }
    
    if (!data.canonicalPath) {
      errors.push({
        type: 'invalid-frontmatter',
        file: filePath,
        message: 'Missing required field: canonicalPath',
      });
    }
    
    // 检查可选字段
    if (!data.description) {
      warnings.push({
        type: 'missing-description',
        docId: data.docId,
        file: filePath,
        message: 'Missing recommended field: description',
      });
    }
    
    if (!data.owners || data.owners.length === 0) {
      warnings.push({
        type: 'missing-owner',
        docId: data.docId,
        file: filePath,
        message: 'Missing recommended field: owners',
      });
    }
    
    return {
      frontmatter: data as DocFrontmatter,
      content: body,
      errors,
      warnings,
    };
  } catch (error) {
    errors.push({
      type: 'invalid-frontmatter',
      file: filePath,
      message: `Failed to parse frontmatter: ${error}`,
    });
    return {
      frontmatter: null,
      content: '',
      errors,
      warnings,
    };
  }
}

/**
 * 解析 YAML frontmatter
 */
function parseYamlFrontmatter(content: string): {
  data: Record<string, any>;
  content: string;
} {
  const frontmatterRegex = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/;
  const match = content.match(frontmatterRegex);
  
  if (!match) {
    return { data: {}, content };
  }
  
  const yamlContent = match[1];
  const body = content.slice(match[0].length);
  
  // 简单的 YAML 解析（生产环境建议使用 gray-matter）
  const data: Record<string, any> = {};
  const lines = yamlContent.split('\n');
  let currentKey = '';
  let currentArray: string[] = [];
  let inArray = false;
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed.startsWith('- ')) {
      // 数组项
      if (inArray) {
        currentArray.push(trimmed.slice(2).replace(/^["']|["']$/g, ''));
      }
    } else if (trimmed.includes(':')) {
      // 保存之前的数组
      if (inArray && currentKey) {
        data[currentKey] = currentArray;
        currentArray = [];
        inArray = false;
      }
      
      const colonIndex = trimmed.indexOf(':');
      const key = trimmed.slice(0, colonIndex).trim();
      const value = trimmed.slice(colonIndex + 1).trim();
      
      currentKey = key;
      
      if (value === '') {
        // 可能是数组的开始
        inArray = true;
        currentArray = [];
      } else {
        // 标量值
        data[key] = value.replace(/^["']|["']$/g, '');
      }
    }
  }
  
  // 保存最后的数组
  if (inArray && currentKey) {
    data[currentKey] = currentArray;
  }
  
  return { data, content: body };
}

/**
 * 批量解析目录下所有 markdown 文件
 */
export function parseAllDocs(docsDir: string): {
  nodes: DocNode[];
  errors: CompilerError[];
  warnings: CompilerWarning[];
} {
  const nodes: DocNode[] = [];
  const allErrors: CompilerError[] = [];
  const allWarnings: CompilerWarning[] = [];
  
  const mdFiles = findMarkdownFiles(docsDir);
  
  for (const filePath of mdFiles) {
    const { frontmatter, errors, warnings } = parseFrontmatter(filePath);
    
    allErrors.push(...errors);
    allWarnings.push(...warnings);
    
    if (frontmatter) {
      const relativePath = path.relative(docsDir, filePath).replace(/\\/g, '/');
      const source = relativePath.replace(/\.md$/, '').replace(/\/index$/, '');
      
      nodes.push({
        ...frontmatter,
        source,
      });
    }
  }
  
  return { nodes, errors: allErrors, warnings: allWarnings };
}

/**
 * 递归查找所有 markdown 文件
 */
function findMarkdownFiles(dir: string): string[] {
  const results: string[] = [];
  
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      
      if (entry.isDirectory()) {
        // 跳过 .vitepress 和 node_modules
        if (entry.name !== '.vitepress' && entry.name !== 'node_modules') {
          results.push(...findMarkdownFiles(fullPath));
        }
      } else if (entry.name.endsWith('.md')) {
        results.push(fullPath);
      }
    }
  } catch (error) {
    console.error(`Error reading directory ${dir}:`, error);
  }
  
  return results;
}

/**
 * 验证 frontmatter 的唯一性
 */
export function validateUniqueness(nodes: DocNode[]): CompilerError[] {
  const errors: CompilerError[] = [];
  const docIdSet = new Set<string>();
  const pathSet = new Set<string>();
  
  for (const node of nodes) {
    // 检查 docId 唯一性
    if (docIdSet.has(node.docId)) {
      errors.push({
        type: 'duplicate-docId',
        docId: node.docId,
        file: node.source,
        message: `Duplicate docId: ${node.docId}`,
      });
    }
    docIdSet.add(node.docId);
    
    // 检查 canonicalPath 唯一性
    if (pathSet.has(node.canonicalPath)) {
      errors.push({
        type: 'duplicate-docId',
        docId: node.docId,
        file: node.source,
        message: `Duplicate canonicalPath: ${node.canonicalPath}`,
      });
    }
    pathSet.add(node.canonicalPath);
  }
  
  return errors;
}

/**
 * 验证依赖完整性
 */
export function validateDependencies(nodes: DocNode[]): CompilerError[] {
  const errors: CompilerError[] = [];
  const docIdSet = new Set(nodes.map(n => n.docId));
  
  for (const node of nodes) {
    if (node.dependsOn) {
      for (const depId of node.dependsOn) {
        if (!docIdSet.has(depId)) {
          errors.push({
            type: 'missing-dependency',
            docId: node.docId,
            file: node.source,
            message: `Missing dependency: ${depId} (referenced by ${node.docId})`,
          });
        }
      }
    }
  }
  
  return errors;
}
