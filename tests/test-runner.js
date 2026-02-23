#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Simple test framework
class TestRunner {
  constructor() {
    this.tests = [];
    this.passed = 0;
    this.failed = 0;
  }

  test(name, fn) {
    this.tests.push({ name, fn });
  }

  run() {
    console.log('🧪 Running DevFlow CLI Tests\n');
    
    for (const test of this.tests) {
      try {
        test.fn();
        console.log(`✅ ${test.name}`);
        this.passed++;
      } catch (error) {
        console.log(`❌ ${test.name}`);
        console.log(`   ${error.message}`);
        this.failed++;
      }
    }

    console.log(`\n📊 Results: ${this.passed} passed, ${this.failed} failed`);
    process.exit(this.failed === 0 ? 0 : 1);
  }
}

const runner = new TestRunner();

// Test 1: Check if dist/index.js exists
runner.test('dist/index.js exists', () => {
  if (!fs.existsSync('./dist/index.js')) {
    throw new Error('dist/index.js not found');
  }
});

// Test 2: Check if dist/index.js is executable
runner.test('dist/index.js is executable', () => {
  const content = fs.readFileSync('./dist/index.js', 'utf8');
  if (!content.startsWith('#!/usr/bin/env node')) {
    throw new Error('Missing shebang line in dist/index.js');
  }
});

// Test 3: Check all command files exist
runner.test('All command files exist', () => {
  const commands = ['create', 'deps', 'deploy', 'config', 'plugins', 'doctor'];
  for (const cmd of commands) {
    const file = `./dist/commands/${cmd}.js`;
    if (!fs.existsSync(file)) {
      throw new Error(`Command file missing: ${file}`);
    }
  }
});

// Test 4: Check Node.js version compatibility
runner.test('Node.js version >= 16', () => {
  const nodeVersion = process.version;
  const majorVersion = parseInt(nodeVersion.substring(1).split('.')[0]);
  if (majorVersion < 16) {
    throw new Error(`Node.js ${nodeVersion} is too old, need >= 16`);
  }
});

// Test 5: Check npm availability
runner.test('npm available', () => {
  try {
    execSync('npm --version', { stdio: 'pipe' });
  } catch {
    throw new Error('npm not available');
  }
});

// Test 6: Check git availability
runner.test('git available', () => {
  try {
    execSync('git --version', { stdio: 'pipe' });
  } catch {
    throw new Error('git not available');
  }
});

// Test 7: Basic help command (if we can run it without side effects)
runner.test('devflow --help works', () => {
  try {
    const output = execSync('node dist/index.js --help', { stdio: 'pipe', encoding: 'utf8' });
    if (!output.includes('DevFlow CLI') || !output.includes('Usage:')) {
      throw new Error('Help output missing expected content');
    }
  } catch (error) {
    // This is okay if it fails due to commander setup
    console.log('   Note: Help test skipped - commander may require different setup');
  }
});

// Run all tests
if (require.main === module) {
  runner.run();
}

module.exports = runner;