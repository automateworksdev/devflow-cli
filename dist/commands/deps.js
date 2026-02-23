"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateDeps = updateDeps;
const chalk_1 = __importDefault(require("chalk"));
const child_process_1 = require("child_process");
async function updateDeps(action, options) {
    console.log(chalk_1.default.cyan(`\n📦 Managing dependencies: ${action}`));
    switch (action) {
        case 'update':
            await updateAllDeps();
            break;
        case 'audit':
            await auditDeps();
            break;
        case 'add':
            if (options.package) {
                await addPackage(options.package);
            }
            else {
                console.log(chalk_1.default.yellow('Please specify a package with --package <name>'));
            }
            break;
        default:
            console.log(chalk_1.default.yellow(`Unknown action: ${action}. Available: update, audit, add`));
    }
}
async function updateAllDeps() {
    console.log(chalk_1.default.cyan('Updating all dependencies...'));
    try {
        // Check for package-lock.json or yarn.lock
        const hasNpm = require('fs').existsSync('package-lock.json');
        const hasYarn = require('fs').existsSync('yarn.lock');
        if (hasNpm) {
            (0, child_process_1.execSync)('npm update', { stdio: 'inherit' });
            console.log(chalk_1.default.green('✅ npm dependencies updated'));
        }
        else if (hasYarn) {
            (0, child_process_1.execSync)('yarn upgrade', { stdio: 'inherit' });
            console.log(chalk_1.default.green('✅ yarn dependencies updated'));
        }
        else {
            console.log(chalk_1.default.yellow('⚠️ No package manager lock file found'));
        }
    }
    catch (error) {
        console.log(chalk_1.default.red('❌ Failed to update dependencies'));
        throw error;
    }
}
async function auditDeps() {
    console.log(chalk_1.default.cyan('Running security audit...'));
    try {
        const hasNpm = require('fs').existsSync('package-lock.json');
        if (hasNpm) {
            (0, child_process_1.execSync)('npm audit', { stdio: 'inherit' });
            console.log(chalk_1.default.cyan('\n💡 Run "npm audit fix" to automatically fix vulnerabilities'));
        }
        else {
            console.log(chalk_1.default.yellow('⚠️ npm audit requires package-lock.json'));
        }
    }
    catch (error) {
        console.log(chalk_1.default.red('❌ Security audit failed'));
        throw error;
    }
}
async function addPackage(packageName) {
    console.log(chalk_1.default.cyan(`Adding package: ${packageName}`));
    try {
        const hasNpm = require('fs').existsSync('package-lock.json');
        if (hasNpm) {
            (0, child_process_1.execSync)(`npm install ${packageName}`, { stdio: 'inherit' });
            console.log(chalk_1.default.green(`✅ Package ${packageName} installed`));
        }
        else {
            console.log(chalk_1.default.yellow('⚠️ Using npm by default'));
            (0, child_process_1.execSync)(`npm install ${packageName}`, { stdio: 'inherit' });
        }
    }
    catch (error) {
        console.log(chalk_1.default.red(`❌ Failed to install package: ${packageName}`));
        throw error;
    }
}
//# sourceMappingURL=deps.js.map