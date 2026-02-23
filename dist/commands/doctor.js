"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.runDoctor = runDoctor;
const chalk_1 = __importDefault(require("chalk"));
const child_process_1 = require("child_process");
const fs_extra_1 = __importDefault(require("fs-extra"));
const os_1 = __importDefault(require("os"));
async function runDoctor() {
    console.log(chalk_1.default.cyan('\n🏥 DevFlow CLI Environment Doctor\n'));
    console.log(chalk_1.default.gray('Checking your development environment...\n'));
    const results = [];
    // Check Node.js version
    try {
        const nodeVersion = process.version;
        const majorVersion = parseInt(nodeVersion.substring(1).split('.')[0]);
        if (majorVersion >= 16) {
            results.push({
                name: 'Node.js Version',
                status: 'pass',
                message: `Node.js ${nodeVersion} installed`
            });
        }
        else {
            results.push({
                name: 'Node.js Version',
                status: 'fail',
                message: `Node.js ${nodeVersion} is outdated`,
                resolution: 'Update to Node.js 16 or later'
            });
        }
    }
    catch {
        results.push({
            name: 'Node.js Version',
            status: 'fail',
            message: 'Node.js not found',
            resolution: 'Install Node.js from https://nodejs.org'
        });
    }
    // Check npm/yarn
    try {
        (0, child_process_1.execSync)('npm --version', { stdio: 'pipe' });
        results.push({
            name: 'npm',
            status: 'pass',
            message: 'npm is available'
        });
    }
    catch {
        results.push({
            name: 'npm',
            status: 'warning',
            message: 'npm not found',
            resolution: 'Install npm (comes with Node.js)'
        });
    }
    // Check Git
    try {
        const gitVersion = (0, child_process_1.execSync)('git --version', { encoding: 'utf8' }).trim();
        results.push({
            name: 'Git',
            status: 'pass',
            message: gitVersion
        });
    }
    catch {
        results.push({
            name: 'Git',
            status: 'warning',
            message: 'Git not found',
            resolution: 'Install Git from https://git-scm.com'
        });
    }
    // Check disk space
    try {
        const stats = fs_extra_1.default.statSync(os_1.default.homedir());
        const freeBytes = os_1.default.freemem();
        const freeGB = freeBytes / 1024 / 1024 / 1024;
        if (freeGB > 5) {
            results.push({
                name: 'Disk Space',
                status: 'pass',
                message: `${freeGB.toFixed(1)} GB available`
            });
        }
        else {
            results.push({
                name: 'Disk Space',
                status: 'warning',
                message: `${freeGB.toFixed(1)} GB available`,
                resolution: 'Consider freeing up disk space'
            });
        }
    }
    catch {
        results.push({
            name: 'Disk Space',
            status: 'warning',
            message: 'Unable to check disk space'
        });
    }
    // Check internet connectivity
    try {
        // Simple ping to Google DNS
        (0, child_process_1.execSync)('curl -s --connect-timeout 3 https://api.github.com', { stdio: 'pipe' });
        results.push({
            name: 'Internet Connectivity',
            status: 'pass',
            message: 'Internet connection detected'
        });
    }
    catch {
        results.push({
            name: 'Internet Connectivity',
            status: 'warning',
            message: 'No internet connection',
            resolution: 'Check your network connection'
        });
    }
    // Check DevFlow CLI installation
    try {
        const packageJson = fs_extra_1.default.readJsonSync(require.resolve('../package.json'));
        results.push({
            name: 'DevFlow CLI',
            status: 'pass',
            message: `Version ${packageJson.version} installed`
        });
    }
    catch {
        results.push({
            name: 'DevFlow CLI',
            status: 'fail',
            message: 'DevFlow CLI not properly installed',
            resolution: 'Reinstall with npm install -g .'
        });
    }
    // Display results
    let passCount = 0;
    let warningCount = 0;
    let failCount = 0;
    results.forEach(result => {
        let icon = '  ';
        if (result.status === 'pass') {
            icon = chalk_1.default.green('✅');
            passCount++;
        }
        else if (result.status === 'warning') {
            icon = chalk_1.default.yellow('⚠️');
            warningCount++;
        }
        else {
            icon = chalk_1.default.red('❌');
            failCount++;
        }
        console.log(`${icon} ${chalk_1.default.bold(result.name)}`);
        console.log(`   ${result.message}`);
        if (result.resolution) {
            console.log(`   ${chalk_1.default.gray(result.resolution)}`);
        }
        console.log('');
    });
    // Summary
    console.log(chalk_1.default.cyan('\n📊 Summary'));
    console.log(chalk_1.default.green(`  ✅ ${passCount} passing`));
    if (warningCount > 0) {
        console.log(chalk_1.default.yellow(`  ⚠️  ${warningCount} warnings`));
    }
    if (failCount > 0) {
        console.log(chalk_1.default.red(`  ❌ ${failCount} failures`));
    }
    // Recommendations
    console.log(chalk_1.default.cyan('\n💡 Recommendations'));
    if (failCount > 0) {
        console.log(chalk_1.default.red('  Fix critical issues before using DevFlow CLI'));
    }
    else if (warningCount > 0) {
        console.log(chalk_1.default.yellow('  Some warnings detected, but DevFlow CLI should work'));
    }
    else {
        console.log(chalk_1.default.green('  Your environment looks great! Ready to build.'));
    }
    // Next steps
    console.log(chalk_1.default.cyan('\n🚀 Next Steps'));
    console.log('  Run: devflow create next-app my-project');
    console.log('  Run: devflow deploy vercel');
    console.log('  Run: devflow start');
    console.log('');
    // Return exit code if there are failures
    if (failCount > 0) {
        process.exitCode = 1;
    }
}
//# sourceMappingURL=doctor.js.map