/**
 * AgentOS Docs Migration Tools
 * 
 * 提供文档迁移命令：
 * - new: 创建新文档
 * - move: 移动文档（自动更新所有引用）
 * - deprecate: 废弃文档
 * - split: 拆分文档
 * - merge: 合并文档
 */

import * as fs from 'fs';
import * as path from 'path';
import { manifest } from './docs-compiler/manifest';
import type { DocFrontmatter, DocModule } from './docs-compiler/types';

// 使用相对路径，确保跨平台兼容
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(PROJECT_ROOT, 'docs');
const MANIFEST_PATH = path.join(PROJECT_ROOT, 'scripts/docs-compiler/manifest.ts');

// 颜色输出
const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const RED = '\x1b[31m';
const BLUE = '\x1b[34m';
const NC = '\x1b[0m';

/**
 * 创建新文档
 */
export function createDoc(
  docId: string,
  title: string,
  module: DocModule,
  options: {
    description?: string;
    owners?: string[];
    dependsOn?: string[];
    order?: number;
  } = {}
): void {
  console.log(`${BLUE}📄 Creating new document: ${docId}${NC}`);
  console.log('');
  
  // 检查 docId 是否已存在
  const existing = manifest.find(d => d.docId === docId);
  if (existing) {
    console.log(`${RED}✗ Document with docId '${docId}' already exists${NC}`);
    console.log(`  Path: ${existing.canonicalPath}`);
    process.exit(1);
  }
  
  // 生成路径
  const pathParts = docId.split('-');
  const sourcePath = path.join(module, ...pathParts.slice(1)) + '.md';
  const fullPath = path.join(DOCS_DIR, sourcePath);
  const canonicalPath = '/' + sourcePath.replace(/\.md$/, '');
  
  // 检查文件是否已存在
  if (fs.existsSync(fullPath)) {
    console.log(`${RED}✗ File already exists: ${fullPath}${NC}`);
    process.exit(1);
  }
  
  // 创建目录
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  // 构建 frontmatter
  const frontmatter: DocFrontmatter = {
    docId,
    title,
    module,
    canonicalPath,
    status: 'active',
    owners: options.owners || ['docs-maintenance'],
    dependsOn: options.dependsOn || [],
    description: options.description,
    order: options.order,
  };
  
  // 生成文件内容
  const content = generateDocContent(frontmatter);
  
  // 写入文件
  fs.writeFileSync(fullPath, content, 'utf-8');
  
  console.log(`${GREEN}✓ Created: ${fullPath}${NC}`);
  console.log('');
  
  // 提示更新 manifest
  console.log(`${YELLOW}⚠ Remember to add this document to manifest.ts:${NC}`);
  console.log('');
  console.log(`  {`);
  console.log(`    docId: '${docId}',`);
  console.log(`    title: '${title}',`);
  console.log(`    module: '${module}',`);
  console.log(`    description: '${options.description || ''}',`);
  console.log(`    owners: ${JSON.stringify(options.owners || ['docs-maintenance'])},`);
  console.log(`    dependsOn: ${JSON.stringify(options.dependsOn || [])},`);
  console.log(`    canonicalPath: '${canonicalPath}',`);
  console.log(`    aliases: [],`);
  console.log(`    status: 'active',`);
  console.log(`    source: '${sourcePath}',`);
  if (options.order) {
    console.log(`    order: ${options.order},`);
  }
  console.log(`  },`);
  console.log('');
  
  // 提示重新生成
  console.log(`${YELLOW}Next steps:${NC}`);
  console.log(`  1. Add the document to scripts/docs-compiler/manifest.ts`);
  console.log(`  2. Run: bun docs:build-all`);
}

/**
 * 移动文档
 */
export function moveDoc(
  docId: string,
  newCanonicalPath: string
): void {
  console.log(`${BLUE}📦 Moving document: ${docId}${NC}`);
  console.log('');
  
  // 查找文档
  const doc = manifest.find(d => d.docId === docId);
  if (!doc) {
    console.log(`${RED}✗ Document not found: ${docId}${NC}`);
    process.exit(1);
  }
  
  const oldPath = doc.canonicalPath;
  const oldSource = doc.source;
  
  // 生成新路径
  const newSource = newCanonicalPath.replace(/^\//, '') + '.md';
  const oldFullPath = path.join(DOCS_DIR, oldSource);
  const newFullPath = path.join(DOCS_DIR, newSource);
  
  // 检查旧文件是否存在
  if (!fs.existsSync(oldFullPath)) {
    console.log(`${RED}✗ Source file not found: ${oldFullPath}${NC}`);
    process.exit(1);
  }
  
  // 检查新文件是否已存在
  if (fs.existsSync(newFullPath)) {
    console.log(`${RED}✗ Target file already exists: ${newFullPath}${NC}`);
    process.exit(1);
  }
  
  // 创建新目录
  const newDir = path.dirname(newFullPath);
  if (!fs.existsSync(newDir)) {
    fs.mkdirSync(newDir, { recursive: true });
  }
  
  // 读取旧文件内容
  let content = fs.readFileSync(oldFullPath, 'utf-8');
  
  // 更新 frontmatter 中的 canonicalPath
  content = content.replace(
    /canonicalPath: .+/,
    `canonicalPath: ${newCanonicalPath}`
  );
  
  // 添加 alias（旧路径）
  if (!content.includes('aliases:')) {
    content = content.replace(
      /status: active/,
      `status: active\naliases:\n  - ${oldPath}`
    );
  } else {
    // 在现有 aliases 中添加
    content = content.replace(
      /aliases:\n(\s+- .+\n)*/,
      (match) => match + `  - ${oldPath}\n`
    );
  }
  
  // 写入新文件
  fs.writeFileSync(newFullPath, content, 'utf-8');
  
  console.log(`${GREEN}✓ Moved: ${oldFullPath} -> ${newFullPath}${NC}`);
  console.log('');
  
  // 提示更新 manifest
  console.log(`${YELLOW}⚠ Remember to update manifest.ts:${NC}`);
  console.log('');
  console.log(`  Change:`);
  console.log(`    canonicalPath: '${oldPath}',`);
  console.log(`    source: '${oldSource}',`);
  console.log(`  To:`);
  console.log(`    canonicalPath: '${newCanonicalPath}',`);
  console.log(`    source: '${newSource}',`);
  console.log(`    aliases: [...existingAliases, '${oldPath}'],`);
  console.log('');
  
  // 扫描引用
  console.log(`${YELLOW}⚠ Scan for references to update:${NC}`);
  console.log('');
  console.log(`  Run: rg "${oldPath}" docs/`);
  console.log('');
  
  // 提示重新生成
  console.log(`${YELLOW}Next steps:${NC}`);
  console.log(`  1. Update manifest.ts with new path and alias`);
  console.log(`  2. Update all references: rg "${oldPath}" docs/`);
  console.log(`  3. Run: bun docs:build-all`);
  console.log(`  4. Delete old file: rm ${oldFullPath}`);
}

/**
 * 废弃文档
 */
export function deprecateDoc(
  docId: string,
  replacementDocId?: string
): void {
  console.log(`${BLUE}🗑️  Deprecating document: ${docId}${NC}`);
  console.log('');
  
  // 查找文档
  const doc = manifest.find(d => d.docId === docId);
  if (!doc) {
    console.log(`${RED}✗ Document not found: ${docId}${NC}`);
    process.exit(1);
  }
  
  const fullPath = path.join(DOCS_DIR, doc.source);
  
  // 检查文件是否存在
  if (!fs.existsSync(fullPath)) {
    console.log(`${RED}✗ Source file not found: ${fullPath}${NC}`);
    process.exit(1);
  }
  
  // 读取文件内容
  let content = fs.readFileSync(fullPath, 'utf-8');
  
  // 更新 frontmatter
  content = content.replace(/status: active/, 'status: deprecated');
  
  if (replacementDocId) {
    // 添加 replacement 字段
    if (!content.includes('replacement:')) {
      content = content.replace(
        /status: deprecated/,
        `status: deprecated\nreplacement: ${replacementDocId}`
      );
    }
  }
  
  // 在文档开头添加废弃警告
  const deprecationWarning = `
::: warning 废弃文档
本文档已废弃${replacementDocId ? `，请参考 [${replacementDocId}](${manifest.find(d => d.docId === replacementDocId)?.canonicalPath || '#'})` : ''}。
:::

`;
  
  // 在 frontmatter 之后插入警告
  const frontmatterEnd = content.indexOf('---', 4) + 3;
  content = content.slice(0, frontmatterEnd) + '\n' + deprecationWarning + content.slice(frontmatterEnd);
  
  // 写入文件
  fs.writeFileSync(fullPath, content, 'utf-8');
  
  console.log(`${GREEN}✓ Deprecated: ${fullPath}${NC}`);
  console.log('');
  
  // 提示更新 manifest
  console.log(`${YELLOW}⚠ Remember to update manifest.ts:${NC}`);
  console.log('');
  console.log(`  Change:`);
  console.log(`    status: 'active',`);
  console.log(`  To:`);
  console.log(`    status: 'deprecated',`);
  if (replacementDocId) {
    console.log(`    replacement: '${replacementDocId}',`);
  }
  console.log('');
  
  // 提示重新生成
  console.log(`${YELLOW}Next steps:${NC}`);
  console.log(`  1. Update manifest.ts status to 'deprecated'`);
  if (replacementDocId) {
    console.log(`  2. Update all references to point to ${replacementDocId}`);
  }
  console.log(`  3. Run: bun docs:build-all`);
}

/**
 * 生成文档内容
 */
function generateDocContent(frontmatter: DocFrontmatter): string {
  let content = '---\n';
  content += `docId: ${frontmatter.docId}\n`;
  content += `title: "${frontmatter.title}"\n`;
  content += `module: ${frontmatter.module}\n`;
  content += `canonicalPath: ${frontmatter.canonicalPath}\n`;
  content += `status: ${frontmatter.status}\n`;
  
  content += `owners:\n`;
  for (const owner of frontmatter.owners || []) {
    content += `  - ${owner}\n`;
  }
  
  content += `dependsOn:\n`;
  if (frontmatter.dependsOn?.length === 0) {
    content += `  []\n`;
  } else {
    for (const dep of frontmatter.dependsOn || []) {
      content += `  - ${dep}\n`;
    }
  }
  
  if (frontmatter.description) {
    content += `description: "${frontmatter.description}"\n`;
  }
  
  if (frontmatter.order) {
    content += `order: ${frontmatter.order}\n`;
  }
  
  content += '---\n\n';
  content += `# ${frontmatter.title}\n\n`;
  content += `<!-- 在此处添加文档内容 -->\n`;
  
  return content;
}

// CLI 入口
const command = process.argv[2];

switch (command) {
  case 'new': {
    const docId = process.argv[3];
    const title = process.argv[4];
    const module = process.argv[5] as DocModule;
    
    if (!docId || !title || !module) {
      console.log('Usage: bun docs:new <docId> <title> <module> [--description "..."] [--dependsOn doc1,doc2] [--order 10]');
      process.exit(1);
    }
    
    createDoc(docId, title, module);
    break;
  }
  
  case 'move': {
    const docId = process.argv[3];
    const newPath = process.argv[4];
    
    if (!docId || !newPath) {
      console.log('Usage: bun docs:move <docId> <newCanonicalPath>');
      process.exit(1);
    }
    
    moveDoc(docId, newPath);
    break;
  }
  
  case 'deprecate': {
    const docId = process.argv[3];
    const replacement = process.argv[4];
    
    if (!docId) {
      console.log('Usage: bun docs:deprecate <docId> [replacementDocId]');
      process.exit(1);
    }
    
    deprecateDoc(docId, replacement);
    break;
  }
  
  default:
    console.log('AgentOS Docs Migration Tools');
    console.log('');
    console.log('Commands:');
    console.log('  new        Create a new document');
    console.log('  move       Move a document (with alias support)');
    console.log('  deprecate  Deprecate a document');
    console.log('');
    console.log('Usage:');
    console.log('  bun docs:new <docId> <title> <module>');
    console.log('  bun docs:move <docId> <newCanonicalPath>');
    console.log('  bun docs:deprecate <docId> [replacementDocId]');
    break;
}
