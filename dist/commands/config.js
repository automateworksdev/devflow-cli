"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.configGet = configGet;
exports.configSet = configSet;
exports.configDelete = configDelete;
exports.configReset = configReset;
exports.configPath = configPath;
const chalk_1 = __importDefault(require("chalk"));
const fs_extra_1 = __importDefault(require("fs-extra"));
const path_1 = __importDefault(require("path"));
const os_1 = __importDefault(require("os"));
const CONFIG_DIR = path_1.default.join(os_1.default.homedir(), '.devflow');
const CONFIG_FILE = path_1.default.join(CONFIG_DIR, 'config.json');
function ensureConfigDir() {
    fs_extra_1.default.ensureDirSync(CONFIG_DIR);
}
function loadConfig() {
    ensureConfigDir();
    if (!fs_extra_1.default.existsSync(CONFIG_FILE)) {
        const defaultConfig = {
            telemetry_opt_in: false,
            default_project_type: 'next-app',
            default_template: 'default',
            api_keys: {},
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        };
        saveConfig(defaultConfig);
        return defaultConfig;
    }
    try {
        const data = fs_extra_1.default.readFileSync(CONFIG_FILE, 'utf8');
        return JSON.parse(data);
    }
    catch (error) {
        console.log(chalk_1.default.yellow('⚠️  Config file corrupted, creating new config'));
        const defaultConfig = {
            telemetry_opt_in: false,
            default_project_type: 'next-app',
            default_template: 'default',
            api_keys: {},
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        };
        saveConfig(defaultConfig);
        return defaultConfig;
    }
}
function saveConfig(config) {
    ensureConfigDir();
    config.updated_at = new Date().toISOString();
    fs_extra_1.default.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
}
async function configGet(key) {
    const config = loadConfig();
    if (!key) {
        console.log(chalk_1.default.cyan('\n📋 DevFlow CLI Configuration\n'));
        console.log(`Config file: ${CONFIG_FILE}`);
        console.log('');
        for (const [k, v] of Object.entries(config)) {
            if (k === 'github_token' && v) {
                console.log(`  ${k}: ${v.substring(0, 4)}...${v.substring(v.length - 4)}`);
            }
            else if (k === 'api_keys') {
                console.log(`  ${k}: ${Object.keys(v).length} keys configured`);
            }
            else {
                console.log(`  ${k}: ${JSON.stringify(v)}`);
            }
        }
        return;
    }
    const value = config[key];
    if (value === undefined) {
        console.log(chalk_1.default.yellow(`⚠️  Config key "${key}" not found`));
    }
    else {
        console.log(chalk_1.default.green(`${key}=${JSON.stringify(value)}`));
    }
}
async function configSet(key, value) {
    const config = loadConfig();
    // Parse value if it looks like JSON
    let parsedValue = value;
    if (value === 'true' || value === 'false') {
        parsedValue = value === 'true';
    }
    else if (value === 'null') {
        parsedValue = null;
    }
    else if (value === 'undefined') {
        parsedValue = undefined;
    }
    else if (!isNaN(Number(value)) && value.trim() !== '') {
        parsedValue = Number(value);
    }
    else if (value.startsWith('{') || value.startsWith('[')) {
        try {
            parsedValue = JSON.parse(value);
        }
        catch {
            // Keep as string
        }
    }
    config[key] = parsedValue;
    saveConfig(config);
    console.log(chalk_1.default.green(`✅ Config updated: ${key}=${JSON.stringify(parsedValue)}`));
}
async function configDelete(key) {
    const config = loadConfig();
    if (config[key] === undefined) {
        console.log(chalk_1.default.yellow(`⚠️  Config key "${key}" not found`));
        return;
    }
    delete config[key];
    saveConfig(config);
    console.log(chalk_1.default.green(`✅ Config key "${key}" deleted`));
}
async function configReset() {
    ensureConfigDir();
    if (fs_extra_1.default.existsSync(CONFIG_FILE)) {
        fs_extra_1.default.removeSync(CONFIG_FILE);
    }
    console.log(chalk_1.default.green('✅ Configuration reset to defaults'));
    console.log(chalk_1.default.cyan('New config file will be created on next command'));
}
async function configPath() {
    console.log(chalk_1.default.cyan(`📁 Config directory: ${CONFIG_DIR}`));
    console.log(chalk_1.default.cyan(`📄 Config file: ${CONFIG_FILE}`));
    if (fs_extra_1.default.existsSync(CONFIG_FILE)) {
        const stats = fs_extra_1.default.statSync(CONFIG_FILE);
        console.log(chalk_1.default.cyan(`📏 Size: ${stats.size} bytes`));
        console.log(chalk_1.default.cyan(`🕒 Modified: ${stats.mtime.toISOString()}`));
    }
}
//# sourceMappingURL=config.js.map