# DevFlow CLI Test Suite

## Overview
Simple, dependency-free test suite for DevFlow CLI. Created to ensure basic functionality before launch.

## Test Files

### `test-runner.js`
Basic CLI validation tests:
1. ✅ `dist/index.js` exists and is executable
2. ✅ All command files exist (`create`, `deps`, `deploy`, `config`, `plugins`, `doctor`)
3. ✅ Node.js version >= 16
4. ✅ npm availability
5. ✅ git availability  
6. ✅ Basic `devflow --help` command structure

### `doctor-test.js`
Doctor command specific tests:
1. ✅ Doctor command produces output
2. ✅ Shows environment checks (Node.js, npm, Git, Disk Space, Internet)
3. ✅ Includes summary section
4. ✅ Includes recommendations section
5. ✅ Includes next steps section
6. ✅ Doctor command exists in help
7. ✅ `devflow --help` works

## Running Tests

```bash
# Run all tests
npm test

# Run doctor-specific tests
npm run test:doctor

# Run individual test files
node tests/test-runner.js
node tests/doctor-test.js
```

## Test Results (Current)
- **Total tests**: 14
- **Passing**: 14
- **Failing**: 0
- **Coverage**: Basic CLI structure and doctor command functionality

## Notes
- Tests are designed to run without external dependencies (no Jest/Mocha)
- Doctor command may exit with code 1 if DevFlow CLI is not globally installed (expected in test environment)
- Integration tests for `create`, `deps`, `deploy` commands require GitHub repository and will be added after launch

## Adding New Tests
1. Create test file in `tests/` directory
2. Use simple Node.js assertions
3. Handle non-zero exit codes gracefully (use `runCommand` helper)
4. Add test script to `package.json` if needed

## Test Philosophy
- **Practical**: Test real user scenarios
- **Simple**: No complex test frameworks
- **Robust**: Handle edge cases and failures gracefully
- **Fast**: Run in under 10 seconds