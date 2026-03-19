/**
 * Add Frontmatter Script
 * 
 * 为所有文档添加 frontmatter 元数据
 * 基于 manifest 中的定义
 */

import * as fs from 'fs';
import * as path from 'path';
import { manifest } from './docs-compiler/manifest';

// 使用绝对路径
const PROJECT_ROOT = 'D:/downloads/AgentOS-zh-v1.1.0-docs';
const DOCS_DIR = path.join(PROJECT_ROOT, 'docs');

// 颜色输出
const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const RED = '\x1b[31m';
const NC = '\x1b[0m';

interface Frontmatter {
  docId: string;
  title: string;
  module: string;
  canonicalPath: string;
  status: string;
  owners: string[];
  dependsOn: string[];
  description?: string;
  order?: number;
}

function addFrontmatter(filePath: string, frontmatter: Frontmatter): boolean {
  try {
    let content = fs.readFileSync(filePath, 'utf-8');
    
    // 检查是否已有 frontmatter
    if (content.startsWith('---')) {
      console.log(`${YELLOW}⚠ Skipping (already has frontmatter): ${filePath}${NC}`);
      return false;
    }
    
    // 构建 frontmatter 字符串
    let fmStr = '---\n';
    fmStr += `docId: ${frontmatter.docId}\n`;
    fmStr += `title: "${frontmatter.title}"\n`;
    fmStr += `module: ${frontmatter.module}\n`;
    fmStr += `canonicalPath: ${frontmatter.canonicalPath}\n`;
    fmStr += `status: ${frontmatter.status}\n`;
    fmStr += `owners:\n`;
    for (const owner of frontmatter.owners) {
      fmStr += `  - ${owner}\n`;
    }
    fmStr += `dependsOn:\n`;
    if (frontmatter.dependsOn.length === 0) {
      fmStr += `  []\n`;
    } else {
      for (const dep of frontmatter.dependsOn) {
        fmStr += `  - ${dep}\n`;
      }
    }
    if (frontmatter.description) {
      fmStr += `description: "${frontmatter.description}"\n`;
    }
    if (frontmatter.order !== undefined) {
      fmStr += `order: ${frontmatter.order}\n`;
    }
    fmStr += '---\n\n';
    
    // 写入新内容
    fs.writeFileSync(filePath, fmStr + content, 'utf-8');
    
    console.log(`${GREEN}✓ Added frontmatter: ${filePath}${NC}`);
    return true;
  } catch (error) {
    console.log(`${RED}✗ Error processing ${filePath}: ${error}${NC}`);
    return false;
  }
}

function main() {
  console.log('🔧 Adding frontmatter to documents...');
  console.log('');
  
  let updated = 0;
  let skipped = 0;
  let errors = 0;
  
  // 处理 manifest 中的所有文档
  for (const doc of manifest) {
    const filePath = path.join(DOCS_DIR, doc.source);
    
    // 检查文件是否存在
    if (!fs.existsSync(filePath)) {
      console.log(`${RED}✗ File not found: ${filePath}${NC}`);
      errors++;
      continue;
    }
    
    // 构建 frontmatter
    const frontmatter: Frontmatter = {
      docId: doc.docId,
      title: doc.title,
      module: doc.module,
      canonicalPath: doc.canonicalPath,
      status: doc.status,
      owners: doc.owners || ['docs-maintenance'],
      dependsOn: doc.dependsOn || [],
      description: doc.description,
      order: doc.order,
    };
    
    // 添加 frontmatter
    if (addFrontmatter(filePath, frontmatter)) {
      updated++;
    } else {
      skipped++;
    }
  }
  
  console.log('');
  console.log('📊 Summary:');
  console.log(`  Total in manifest: ${manifest.length}`);
  console.log(`  Updated: ${updated}`);
  console.log(`  Skipped: ${skipped}`);
  console.log(`  Errors: ${errors}`);
  console.log('');
  
  if (updated > 0) {
    console.log(`${GREEN}✓ Frontmatter added successfully!${NC}`);
  } else {
    console.log(`${YELLOW}⚠ No files were updated${NC}`);
  }
}

main();
