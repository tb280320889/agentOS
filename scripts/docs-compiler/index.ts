/**
 * AgentOS Docs Compiler - Main Entry
 * 
 * 文档编译器的主入口，提供以下命令：
 * - check: 验证文档一致性
 * - sidebar: 生成 sidebar 配置
 * - llms: 生成 llms.txt
 * - build: 完整构建（验证 + 生成）
 * - impact: 分析变更影响
 */

import * as fs from 'fs';
import * as path from 'path';
import { manifest, getDocById, getDocByPath } from './manifest';
import { parseFrontmatter, validateUniqueness, validateDependencies } from './parser';
import { buildDocGraph, analyzeImpact, detectCycles, visualizeGraph } from './graph';
import { generateSidebar, generateSidebarFile } from './sidebar';
import { generateLlmsTxt, generateLlmsFullTxt } from './llms';
import type { CompilerResult, CompilerError, CompilerWarning, DocNode } from './types';

// 配置
const DOCS_DIR = path.resolve(__dirname, '../../docs');
const CONFIG_FILE = path.join(DOCS_DIR, '.vitepress/config.mts');
const SIDEBAR_OUTPUT = path.join(DOCS_DIR, '.vitepress/sidebar.ts');
const LLMS_OUTPUT = path.resolve(__dirname, '../../llms.txt');
const LLMS_FULL_OUTPUT = path.resolve(__dirname, '../../llms-full.txt');

/**
 * 主函数
 */
async function main() {
  const command = process.argv[2] || 'check';
  
  console.log('🔧 AgentOS Docs Compiler');
  console.log(`📁 Docs directory: ${DOCS_DIR}`);
  console.log(`📝 Command: ${command}`);
  console.log('');
  
  switch (command) {
    case 'check':
      await runCheck();
      break;
    case 'sidebar':
      await generateSidebarConfig();
      break;
    case 'llms':
      await generateLlms();
      break;
    case 'build':
      await runBuild();
      break;
    case 'impact':
      await runImpactAnalysis();
      break;
    case 'graph':
      await visualizeDependencyGraph();
      break;
    case 'validate':
      await validateManifest();
      break;
    default:
      console.error(`Unknown command: ${command}`);
      printUsage();
      process.exit(1);
  }
}

/**
 * 运行检查
 */
async function runCheck() {
  console.log('🔍 Running document checks...');
  console.log('');
  
  const result = await compileDocs();
  
  // 输出错误
  if (result.errors.length > 0) {
    console.log('❌ Errors:');
    for (const error of result.errors) {
      console.log(`  - [${error.type}] ${error.message}`);
      if (error.file) {
        console.log(`    File: ${error.file}`);
      }
    }
    console.log('');
  }
  
  // 输出警告
  if (result.warnings.length > 0) {
    console.log('⚠️  Warnings:');
    for (const warning of result.warnings) {
      console.log(`  - [${warning.type}] ${warning.message}`);
      if (warning.file) {
        console.log(`    File: ${warning.file}`);
      }
    }
    console.log('');
  }
  
  // 输出统计
  console.log('📊 Statistics:');
  console.log(`  - Total documents: ${manifest.length}`);
  console.log(`  - Errors: ${result.errors.length}`);
  console.log(`  - Warnings: ${result.warnings.length}`);
  console.log('');
  
  if (result.errors.length > 0) {
    console.log('❌ Check failed!');
    process.exit(1);
  } else {
    console.log('✅ Check passed!');
  }
}

/**
 * 生成 sidebar 配置
 */
async function generateSidebarConfig() {
  console.log('📐 Generating sidebar configuration...');
  console.log('');
  
  const sidebar = generateSidebar(manifest);
  const content = generateSidebarFile(sidebar);
  
  fs.writeFileSync(SIDEBAR_OUTPUT, content, 'utf-8');
  
  console.log(`✅ Generated: ${SIDEBAR_OUTPUT}`);
  console.log(`📊 Sidebar entries: ${Object.keys(sidebar).length} modules`);
}

/**
 * 生成 llms.txt
 */
async function generateLlms() {
  console.log('📄 Generating llms.txt...');
  console.log('');
  
  const llmsContent = generateLlmsTxt(manifest);
  fs.writeFileSync(LLMS_OUTPUT, llmsContent, 'utf-8');
  
  console.log(`✅ Generated: ${LLMS_OUTPUT}`);
  
  const llmsFullContent = generateLlmsFullTxt(manifest, DOCS_DIR);
  fs.writeFileSync(LLMS_FULL_OUTPUT, llmsFullContent, 'utf-8');
  
  console.log(`✅ Generated: ${LLMS_FULL_OUTPUT}`);
}

/**
 * 完整构建
 */
async function runBuild() {
  console.log('🏗️  Running full build...');
  console.log('');
  
  // 1. 验证
  console.log('Step 1: Validation');
  const result = await compileDocs();
  
  if (result.errors.length > 0) {
    console.log('❌ Validation failed!');
    for (const error of result.errors) {
      console.log(`  - ${error.message}`);
    }
    process.exit(1);
  }
  console.log('✅ Validation passed');
  console.log('');
  
  // 2. 生成 sidebar
  console.log('Step 2: Generating sidebar');
  await generateSidebarConfig();
  console.log('');
  
  // 3. 生成 llms
  console.log('Step 3: Generating llms.txt');
  await generateLlms();
  console.log('');
  
  console.log('🎉 Build complete!');
}

/**
 * 运行影响分析
 */
async function runImpactAnalysis() {
  const docId = process.argv[3];
  
  if (!docId) {
    console.error('Please provide a docId:');
    console.error('  bun docs-compiler impact <docId>');
    process.exit(1);
  }
  
  console.log(`🔍 Analyzing impact for: ${docId}`);
  console.log('');
  
  const graph = buildDocGraph(manifest);
  const impact = analyzeImpact(graph, docId, 'update');
  
  const node = getDocById(docId);
  if (!node) {
    console.error(`Document not found: ${docId}`);
    process.exit(1);
  }
  
  console.log(`📄 Document: ${node.title}`);
  console.log(`📁 Path: ${node.canonicalPath}`);
  console.log('');
  
  console.log('📊 Impact Analysis:');
  console.log(`  Direct impact: ${impact.directImpact.length} documents`);
  console.log(`  Transitive impact: ${impact.transitiveImpact.length} documents`);
  console.log(`  Total impact: ${impact.totalImpact.length} documents`);
  console.log('');
  
  if (impact.directImpact.length > 0) {
    console.log('Direct dependencies:');
    for (const depId of impact.directImpact) {
      const depNode = getDocById(depId);
      console.log(`  - ${depId}: ${depNode?.title || 'Unknown'}`);
    }
    console.log('');
  }
  
  if (impact.transitiveImpact.length > 0) {
    console.log('Transitive dependencies:');
    for (const depId of impact.transitiveImpact) {
      const depNode = getDocById(depId);
      console.log(`  - ${depId}: ${depNode?.title || 'Unknown'}`);
    }
  }
}

/**
 * 可视化依赖图
 */
async function visualizeDependencyGraph() {
  console.log('📊 Document Dependency Graph');
  console.log('');
  
  const graph = buildDocGraph(manifest);
  const visualization = visualizeGraph(graph);
  
  console.log(visualization);
  
  // 检测循环依赖
  const cycles = detectCycles(graph);
  if (cycles.length > 0) {
    console.log('⚠️  Circular dependencies detected:');
    for (const cycle of cycles) {
      console.log(`  ${cycle.join(' -> ')}`);
    }
  }
}

/**
 * 验证 manifest
 */
async function validateManifest() {
  console.log('🔍 Validating manifest...');
  console.log('');
  
  const errors: CompilerError[] = [];
  const warnings: CompilerWarning[] = [];
  
  // 验证唯一性
  const uniquenessErrors = validateUniqueness(manifest);
  errors.push(...uniquenessErrors);
  
  // 验证依赖
  const dependencyErrors = validateDependencies(manifest);
  errors.push(...dependencyErrors);
  
  // 检查文件是否存在
  for (const node of manifest) {
    const filePath = path.join(DOCS_DIR, node.source);
    if (!fs.existsSync(filePath)) {
      errors.push({
        type: 'broken-link',
        docId: node.docId,
        file: node.source,
        message: `Source file not found: ${node.source}`,
      });
    }
  }
  
  // 输出结果
  if (errors.length > 0) {
    console.log('❌ Validation errors:');
    for (const error of errors) {
      console.log(`  - ${error.message}`);
    }
  }
  
  if (warnings.length > 0) {
    console.log('⚠️  Validation warnings:');
    for (const warning of warnings) {
      console.log(`  - ${warning.message}`);
    }
  }
  
  console.log('');
  console.log(`📊 Total: ${manifest.length} documents`);
  console.log(`❌ Errors: ${errors.length}`);
  console.log(`⚠️  Warnings: ${warnings.length}`);
  
  if (errors.length > 0) {
    process.exit(1);
  }
}

/**
 * 编译文档
 */
async function compileDocs(): Promise<CompilerResult> {
  const errors: CompilerError[] = [];
  const warnings: CompilerWarning[] = [];
  
  // 验证唯一性
  errors.push(...validateUniqueness(manifest));
  
  // 验证依赖
  errors.push(...validateDependencies(manifest));
  
  // 检查文件是否存在
  for (const node of manifest) {
    const filePath = path.join(DOCS_DIR, node.source);
    if (!fs.existsSync(filePath)) {
      errors.push({
        type: 'broken-link',
        docId: node.docId,
        file: node.source,
        message: `Source file not found: ${node.source}`,
      });
    }
  }
  
  return {
    success: errors.length === 0,
    errors,
    warnings,
    generatedFiles: [],
  };
}

/**
 * 打印使用说明
 */
function printUsage() {
  console.log('Usage: bun docs-compiler <command>');
  console.log('');
  console.log('Commands:');
  console.log('  check      Validate document consistency');
  console.log('  sidebar    Generate sidebar configuration');
  console.log('  llms       Generate llms.txt');
  console.log('  build      Full build (validate + generate)');
  console.log('  impact     Analyze change impact');
  console.log('  graph      Visualize dependency graph');
  console.log('  validate   Validate manifest');
  console.log('');
}

// 运行主函数
main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
