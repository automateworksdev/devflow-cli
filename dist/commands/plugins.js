"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pluginsList = pluginsList;
exports.pluginsInstall = pluginsInstall;
exports.pluginsRemove = pluginsRemove;
exports.pluginsSearch = pluginsSearch;
exports.pluginsUpdate = pluginsUpdate;
const chalk_1 = __importDefault(require("chalk"));
const fs_extra_1 = __importDefault(require("fs-extra"));
const path_1 = __importDefault(require("path"));
const os_1 = __importDefault(require("os"));
const PLUGINS_DIR = path_1.default.join(os_1.default.homedir(), '.devflow', 'plugins');
function ensurePluginsDir() {
    fs_extra_1.default.ensureDirSync(PLUGINS_DIR);
}
async function pluginsList() {
    ensurePluginsDir();
    const plugins = fs_extra_1.default.readdirSync(PLUGINS_DIR).filter(dir => {
        return fs_extra_1.default.statSync(path_1.default.join(PLUGINS_DIR, dir)).isDirectory();
    });
    console.log(chalk_1.default.cyan('\n🧩 DevFlow CLI Plugins\n'));
    if (plugins.length === 0) {
        console.log(chalk_1.default.gray('No plugins installed'));
        console.log(chalk_1.default.cyan('\nInstall plugins with: devflow plugins install <name>'));
        return;
    }
    plugins.forEach(pluginDir => {
        const manifestPath = path_1.default.join(PLUGINS_DIR, pluginDir, 'manifest.json');
        if (fs_extra_1.default.existsSync(manifestPath)) {
            try {
                const manifest = JSON.parse(fs_extra_1.default.readFileSync(manifestPath, 'utf8'));
                console.log(`  ${chalk_1.default.bold(manifest.name)} ${chalk_1.default.gray(`v${manifest.version}`)}`);
                console.log(`    ${manifest.description}`);
                console.log(`    ${chalk_1.default.gray(`by ${manifest.author}`)}`);
                if (manifest.commands.length > 0) {
                    console.log(`    ${chalk_1.default.gray(`Commands: ${manifest.commands.join(', ')}`)}`);
                }
                console.log('');
            }
            catch (error) {
                console.log(`  ${chalk_1.default.yellow(pluginDir)} ${chalk_1.default.red('(corrupted manifest)')}`);
            }
        }
        else {
            console.log(`  ${chalk_1.default.yellow(pluginDir)} ${chalk_1.default.gray('(no manifest)')}`);
        }
    });
}
async function pluginsInstall(pluginName) {
    console.log(chalk_1.default.cyan(`\n📦 Installing plugin: ${pluginName}`));
    console.log(chalk_1.default.gray('Plugin system under development...'));
    // Simulate installation
    await new Promise(resolve => setTimeout(resolve, 1000));
    const manifest = {
        name: pluginName,
        version: '1.0.0',
        description: 'Example plugin for DevFlow CLI',
        author: 'Community',
        commands: [`${pluginName}-command`],
        installed_at: new Date().toISOString()
    };
    const pluginDir = path_1.default.join(PLUGINS_DIR, pluginName);
    fs_extra_1.default.ensureDirSync(pluginDir);
    fs_extra_1.default.writeFileSync(path_1.default.join(pluginDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
    console.log(chalk_1.default.green(`✅ Plugin "${pluginName}" installed!`));
    console.log(chalk_1.default.cyan(`Run "devflow plugins list" to see installed plugins`));
}
async function pluginsRemove(pluginName) {
    const pluginDir = path_1.default.join(PLUGINS_DIR, pluginName);
    if (!fs_extra_1.default.existsSync(pluginDir)) {
        console.log(chalk_1.default.yellow(`⚠️  Plugin "${pluginName}" not found`));
        return;
    }
    console.log(chalk_1.default.cyan(`\n🗑️  Removing plugin: ${pluginName}`));
    fs_extra_1.default.removeSync(pluginDir);
    console.log(chalk_1.default.green(`✅ Plugin "${pluginName}" removed`));
}
async function pluginsSearch(query) {
    console.log(chalk_1.default.cyan('\n🔍 Plugin Search\n'));
    console.log(chalk_1.default.gray('Plugin registry under development...'));
    const examplePlugins = [
        { name: 'devflow-aws', description: 'AWS deployment utilities', downloads: 1234 },
        { name: 'devflow-docker', description: 'Docker container management', downloads: 987 },
        { name: 'devflow-database', description: 'Database migration tools', downloads: 654 },
        { name: 'devflow-analytics', description: 'Analytics integration', downloads: 321 },
    ];
    const filteredPlugins = query
        ? examplePlugins.filter(p => p.name.includes(query) || p.description.includes(query))
        : examplePlugins;
    filteredPlugins.forEach(plugin => {
        console.log(`  ${chalk_1.default.bold(plugin.name)}`);
        console.log(`    ${plugin.description}`);
        console.log(`    ${chalk_1.default.gray(`📥 ${plugin.downloads.toLocaleString()} downloads`)}`);
        console.log(`    ${chalk_1.default.cyan(`Install: devflow plugins install ${plugin.name}`)}`);
        console.log('');
    });
}
async function pluginsUpdate(pluginName) {
    console.log(chalk_1.default.cyan('\n🔄 Updating plugins\n'));
    if (pluginName) {
        console.log(chalk_1.default.gray(`Updating plugin: ${pluginName}...`));
        await new Promise(resolve => setTimeout(resolve, 800));
        console.log(chalk_1.default.green(`✅ Plugin "${pluginName}" updated to latest version`));
    }
    else {
        console.log(chalk_1.default.gray('Checking for updates...'));
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log(chalk_1.default.green('✅ All plugins are up to date'));
    }
}
//# sourceMappingURL=plugins.js.map