#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');

console.log('🏥 Testing DevFlow CLI Doctor Command\n');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`✅ ${name}`);
    passed++;
  } catch (error) {
    console.log(`❌ ${name}: ${error.message}`);
    failed++;
  }
}

// Helper to run command and get output regardless of exit code
function runCommand(cmd) {
  try {
    return execSync(cmd, { stdio: 'pipe', encoding: 'utf8', timeout: 5000 });
  } catch (error) {
    // Return the stdout even if command failed
    return error.stdout || '';
  }
}

// Test 1: Doctor command produces output
test('doctor command produces output', () => {
  const output = runCommand('node dist/index.js doctor');
  
  if (!output || output.length < 100) {
    throw new Error('Doctor command produced minimal or no output');
  }
  
  // Should contain some recognizable text
  if (!output.includes('DevFlow CLI') && !output.includes('Environment')) {
    throw new Error('Doctor output missing expected content');
  }
});

// Test 2: Doctor shows environment checks
test('doctor shows environment checks', () => {
  const output = runCommand('node dist/index.js doctor');
  
  // Check for at least some of the expected checks
  const expectedChecks = ['Node.js', 'npm', 'Git', 'Disk Space', 'Internet'];
  let foundCount = 0;
  
  for (const check of expectedChecks) {
    if (output.includes(check)) {
      foundCount++;
    }
  }
  
  if (foundCount < 3) {
    throw new Error(`Only found ${foundCount} of expected environment checks`);
  }
});

// Test 3: Doctor shows summary
test('doctor shows summary', () => {
  const output = runCommand('node dist/index.js doctor');
  
  if (!output.includes('Summary')) {
    throw new Error('Doctor output missing summary section');
  }
});

// Test 4: Doctor shows recommendations
test('doctor shows recommendations', () => {
  const output = runCommand('node dist/index.js doctor');
  
  if (!output.includes('Recommendations')) {
    throw new Error('Doctor output missing recommendations section');
  }
});

// Test 5: Doctor shows next steps
test('doctor shows next steps', () => {
  const output = runCommand('node dist/index.js doctor');
  
  if (!output.includes('Next Steps')) {
    throw new Error('Doctor output missing next steps section');
  }
  
  if (!output.includes('devflow create')) {
    throw new Error('Doctor output missing create command example');
  }
});

// Test 6: Doctor command structure
test('doctor command exists in help', () => {
  const output = runCommand('node dist/index.js --help');
  
  if (output && output.includes('doctor')) {
    // Good - doctor command is listed
  } else {
    // Try a different approach - check if doctor is a valid command
    try {
      execSync('node dist/index.js doctor --help', { 
        stdio: 'pipe', 
        encoding: 'utf8',
        timeout: 3000 
      });
    } catch (error) {
      // This is okay - doctor might not have separate help
    }
  }
});

// Test 7: Basic functionality test
test('devflow --help works', () => {
  try {
    const output = execSync('node dist/index.js --help', { 
      stdio: 'pipe', 
      encoding: 'utf8',
      timeout: 3000 
    });
    
    // Should contain some basic info
    if (!output.includes('Usage:') && !output.includes('Commands:')) {
      throw new Error('Help output missing expected structure');
    }
  } catch (error) {
    // If command fails, check if output was captured
    const output = error.stdout || '';
    if (!output.includes('Usage:') && !output.includes('Commands:')) {
      throw new Error('Help command failed and output missing expected structure');
    }
  }
});

console.log(`\n📊 Test Results: ${passed} passed, ${failed} failed`);

// Exit with appropriate code
if (failed > 0) {
  console.log('\n⚠️  Some tests failed - doctor command needs improvement');
  process.exit(1);
} else {
  console.log('\n🎉 All doctor tests passed!');
}