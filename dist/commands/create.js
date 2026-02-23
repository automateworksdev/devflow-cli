"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProject = createProject;
const chalk_1 = __importDefault(require("chalk"));
const fs_extra_1 = __importDefault(require("fs-extra"));
const path_1 = __importDefault(require("path"));
async function createProject(projectType, projectName, options) {
    console.log(chalk_1.default.cyan(`\n🚀 Creating ${projectType} project: ${projectName}`));
    console.log(chalk_1.default.gray('Options:', JSON.stringify(options, null, 2)));
    // Create project directory
    const projectDir = path_1.default.join(process.cwd(), projectName);
    if (fs_extra_1.default.existsSync(projectDir)) {
        throw new Error(`Directory ${projectName} already exists`);
    }
    fs_extra_1.default.ensureDirSync(projectDir);
    // Create basic project structure
    const templates = {
        'next-app': () => createNextApp(projectDir, options),
        'react-app': () => createReactApp(projectDir, options),
        'vue-app': () => createVueApp(projectDir, options),
        'svelte-app': () => createSvelteApp(projectDir, options),
        'api-server': () => createApiServer(projectDir, options),
        'fullstack': () => createFullstackApp(projectDir, options),
        'cli-tool': () => createCliTool(projectDir, options),
        'library': () => createLibrary(projectDir, options),
        'static-site': () => createStaticSite(projectDir, options),
        'python-api': () => createPythonApi(projectDir, options),
    };
    const createFn = templates[projectType];
    if (!createFn) {
        throw new Error(`Unknown project type: ${projectType}. Available: ${Object.keys(templates).join(', ')}`);
    }
    await createFn();
    console.log(chalk_1.default.green(`\n✅ Project ${projectName} created at ${projectDir}`));
}
function createNextApp(projectDir, options) {
    console.log(chalk_1.default.cyan('Setting up Next.js project...'));
    // Create basic files
    const files = {
        'package.json': JSON.stringify({
            name: path_1.default.basename(projectDir),
            version: '0.1.0',
            scripts: {
                dev: 'next dev',
                build: 'next build',
                start: 'next start',
                lint: 'next lint'
            },
            dependencies: {
                next: '^14.0.0',
                react: '^18.2.0',
                'react-dom': '^18.2.0'
            },
            devDependencies: {
                '@types/node': '^20.0.0',
                '@types/react': '^18.2.0',
                '@types/react-dom': '^18.2.0',
                typescript: '^5.0.0',
                tailwindcss: options.tailwind ? '^3.3.0' : undefined,
                '@tailwindcss/forms': options.tailwind ? '^0.5.7' : undefined
            }
        }, null, 2),
        'tsconfig.json': JSON.stringify({
            compilerOptions: {
                target: 'es5',
                lib: ['dom', 'dom.iterable', 'esnext'],
                allowJs: true,
                skipLibCheck: true,
                strict: true,
                noEmit: true,
                esModuleInterop: true,
                module: 'esnext',
                moduleResolution: 'node',
                resolveJsonModule: true,
                isolatedModules: true,
                jsx: 'preserve',
                incremental: true,
                plugins: [{ name: 'next' }],
                paths: { '@/*': ['./*'] }
            },
            include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
            exclude: ['node_modules']
        }, null, 2),
        'README.md': `# ${path_1.default.basename(projectDir)}\n\nA Next.js project created with DevFlow CLI.\n\n## Getting Started\n\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n\nOpen [http://localhost:3000](http://localhost:3000) in your browser.\n`
    };
    Object.entries(files).forEach(([filename, content]) => {
        if (content) {
            fs_extra_1.default.writeFileSync(path_1.default.join(projectDir, filename), content);
        }
    });
    console.log(chalk_1.default.green('✅ Next.js project files created'));
}
function createReactApp(projectDir, options) {
    console.log(chalk_1.default.cyan('Setting up React project...'));
    const files = {
        'package.json': JSON.stringify({
            name: path_1.default.basename(projectDir),
            version: '0.1.0',
            scripts: {
                start: 'react-scripts start',
                build: 'react-scripts build',
                test: 'react-scripts test',
                eject: 'react-scripts eject'
            },
            dependencies: {
                react: '^18.2.0',
                'react-dom': '^18.2.0',
                'react-scripts': '5.0.1',
                'web-vitals': '^2.1.4'
            },
            devDependencies: {
                '@types/react': '^18.2.0',
                '@types/react-dom': '^18.2.0',
                typescript: options.typescript ? '^5.0.0' : undefined,
                tailwindcss: options.tailwind ? '^3.3.0' : undefined
            },
            browserslist: {
                production: ['>0.2%', 'not dead', 'not op_mini all'],
                development: ['last 1 chrome version', 'last 1 firefox version', 'last 1 safari version']
            }
        }, null, 2),
        'src/index.js': `import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`,
        'src/App.js': `import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to ${path_1.default.basename(projectDir)}</h1>
        <p>Created with DevFlow CLI</p>
      </header>
    </div>
  );
}

export default App;`,
        'README.md': `# ${path_1.default.basename(projectDir)}\n\nA React project created with DevFlow CLI.\n\n## Getting Started\n\n\`\`\`bash\nnpm install\nnpm start\n\`\`\`\n\nOpen [http://localhost:3000](http://localhost:3000) in your browser.\n`
    };
    Object.entries(files).forEach(([filename, content]) => {
        if (content) {
            const filePath = path_1.default.join(projectDir, filename);
            fs_extra_1.default.ensureDirSync(path_1.default.dirname(filePath));
            fs_extra_1.default.writeFileSync(filePath, content);
        }
    });
    console.log(chalk_1.default.green('✅ React project files created'));
}
function createApiServer(projectDir, options) {
    console.log(chalk_1.default.cyan('Setting up API server...'));
    const files = {
        'package.json': JSON.stringify({
            name: path_1.default.basename(projectDir),
            version: '0.1.0',
            type: options.typescript ? 'module' : 'commonjs',
            scripts: {
                start: options.typescript ? 'node dist/index.js' : 'node src/index.js',
                dev: options.typescript ? 'tsx watch src/index.ts' : 'nodemon src/index.js',
                build: options.typescript ? 'tsc' : undefined,
                test: 'jest'
            },
            dependencies: {
                express: '^4.18.0',
                cors: '^2.8.5',
                helmet: '^7.0.0',
                'compression': '^1.7.4',
                dotenv: '^16.0.0'
            },
            devDependencies: {
                nodemon: '^3.0.0',
                jest: '^29.0.0',
                '@types/express': options.typescript ? '^4.17.0' : undefined,
                '@types/cors': options.typescript ? '^2.8.0' : undefined,
                '@types/jest': options.typescript ? '^29.0.0' : undefined,
                typescript: options.typescript ? '^5.0.0' : undefined,
                tsx: options.typescript ? '^4.0.0' : undefined
            }
        }, null, 2),
        ['src/index.' + (options.typescript ? 'ts' : 'js')]: `import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(helmet());
app.use(compression());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes
app.get('/api/v1/hello', (req, res) => {
  res.json({ message: 'Hello from ${path_1.default.basename(projectDir)} API!' });
});

// Start server
app.listen(PORT, () => {
  console.log(\`🚀 Server running on port \${PORT}\`);
});`,
        '.env.example': `PORT=3000
NODE_ENV=development
API_KEY=your_api_key_here`,
        'README.md': `# ${path_1.default.basename(projectDir)}\n\nAn API server created with DevFlow CLI.\n\n## Getting Started\n\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n\nServer will start at http://localhost:3000\n\n## API Endpoints\n\n- GET /health - Health check\n- GET /api/v1/hello - Sample endpoint\n`
    };
    Object.entries(files).forEach(([filename, content]) => {
        if (content) {
            const filePath = path_1.default.join(projectDir, filename);
            fs_extra_1.default.ensureDirSync(path_1.default.dirname(filePath));
            fs_extra_1.default.writeFileSync(filePath, content);
        }
    });
    console.log(chalk_1.default.green('✅ API server project files created'));
}
function createFullstackApp(projectDir, options) {
    console.log(chalk_1.default.cyan('Setting up full-stack application...'));
    // Create frontend and backend directories
    const frontendDir = path_1.default.join(projectDir, 'frontend');
    const backendDir = path_1.default.join(projectDir, 'backend');
    fs_extra_1.default.ensureDirSync(frontendDir);
    fs_extra_1.default.ensureDirSync(backendDir);
    // Create frontend (Next.js)
    const frontendFiles = {
        'package.json': JSON.stringify({
            name: `${path_1.default.basename(projectDir)}-frontend`,
            version: '0.1.0',
            scripts: {
                dev: 'next dev',
                build: 'next build',
                start: 'next start',
                lint: 'next lint'
            },
            dependencies: {
                next: '^14.0.0',
                react: '^18.2.0',
                'react-dom': '^18.2.0',
                axios: '^1.5.0'
            },
            devDependencies: {
                '@types/node': '^20.0.0',
                '@types/react': '^18.2.0',
                '@types/react-dom': '^18.2.0',
                typescript: '^5.0.0'
            }
        }, null, 2),
        'src/app/page.tsx': `export default function Home() {
  return (
    <main>
      <h1>${path_1.default.basename(projectDir)} - Full Stack App</h1>
      <p>Created with DevFlow CLI</p>
    </main>
  );
}`
    };
    // Create backend (Express API)
    const backendFiles = {
        'package.json': JSON.stringify({
            name: `${path_1.default.basename(projectDir)}-backend`,
            version: '0.1.0',
            scripts: {
                start: 'node dist/index.js',
                dev: 'tsx watch src/index.ts',
                build: 'tsc'
            },
            dependencies: {
                express: '^4.18.0',
                cors: '^2.8.5',
                helmet: '^7.0.0',
                'compression': '^1.7.4',
                dotenv: '^16.0.0'
            },
            devDependencies: {
                '@types/express': '^4.17.0',
                '@types/cors': '^2.8.0',
                typescript: '^5.0.0',
                tsx: '^4.0.0'
            }
        }, null, 2),
        'src/index.ts': `import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(helmet());
app.use(compression());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'backend' });
});

app.listen(PORT, () => {
  console.log(\`🚀 Backend server running on port \${PORT}\`);
});`
    };
    // Write frontend files
    Object.entries(frontendFiles).forEach(([filename, content]) => {
        const filePath = path_1.default.join(frontendDir, filename);
        fs_extra_1.default.ensureDirSync(path_1.default.dirname(filePath));
        fs_extra_1.default.writeFileSync(filePath, content);
    });
    // Write backend files
    Object.entries(backendFiles).forEach(([filename, content]) => {
        const filePath = path_1.default.join(backendDir, filename);
        fs_extra_1.default.ensureDirSync(path_1.default.dirname(filePath));
        fs_extra_1.default.writeFileSync(filePath, content);
    });
    // Create root README
    const rootReadme = `# ${path_1.default.basename(projectDir)}\n\nFull-stack application created with DevFlow CLI.\n\n## Project Structure\n\n- \`frontend/\` - Next.js application\n- \`backend/\` - Express API server\n\n## Getting Started\n\n### Backend\n\n\`\`\`bash\ncd backend\nnpm install\nnpm run dev\n\`\`\`\n\n### Frontend\n\n\`\`\`bash\ncd frontend\nnpm install\nnpm run dev\n\`\`\`\n\n## Development\n\nBoth servers run concurrently. Backend on port 3001, frontend on port 3000.\n`;
    fs_extra_1.default.writeFileSync(path_1.default.join(projectDir, 'README.md'), rootReadme);
    console.log(chalk_1.default.green('✅ Full-stack project files created'));
}
function createCliTool(projectDir, options) {
    console.log(chalk_1.default.cyan('Setting up CLI tool...'));
    const files = {
        'package.json': JSON.stringify({
            name: path_1.default.basename(projectDir),
            version: '0.1.0',
            type: 'module',
            bin: {
                [path_1.default.basename(projectDir)]: './dist/index.js'
            },
            scripts: {
                build: 'tsc',
                dev: 'tsx watch src/index.ts',
                start: 'node dist/index.js',
                test: 'jest'
            },
            dependencies: {
                commander: '^11.0.0',
                chalk: '^5.2.0',
                ora: '^7.0.1',
                'inquirer': '^9.2.10'
            },
            devDependencies: {
                '@types/node': '^20.0.0',
                '@types/inquirer': '^9.0.3',
                typescript: '^5.0.0',
                tsx: '^4.0.0',
                '@types/jest': '^29.0.0',
                jest: '^29.0.0'
            }
        }, null, 2),
        'src/index.ts': `#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';

const program = new Command();

program
  .name('${path_1.default.basename(projectDir)}')
  .description('CLI tool created with DevFlow CLI')
  .version('0.1.0');

program
  .command('hello')
  .description('Say hello')
  .action(() => {
    console.log(chalk.green('Hello from ${path_1.default.basename(projectDir)}!'));
  });

program.parse();`,
        'tsconfig.json': JSON.stringify({
            compilerOptions: {
                target: 'ES2022',
                module: 'NodeNext',
                moduleResolution: 'NodeNext',
                outDir: './dist',
                rootDir: './src',
                strict: true,
                esModuleInterop: true,
                skipLibCheck: true,
                forceConsistentCasingInFileNames: true,
                resolveJsonModule: true,
                declaration: true
            },
            include: ['src/**/*'],
            exclude: ['node_modules', 'dist']
        }, null, 2),
        'README.md': `# ${path_1.default.basename(projectDir)}\n\nCLI tool created with DevFlow CLI.\n\n## Installation\n\n\`\`\`bash\nnpm install -g .\n\`\`\`\n\n## Usage\n\n\`\`\`bash\n${path_1.default.basename(projectDir)} --help\n${path_1.default.basename(projectDir)} hello\n\`\`\`\n\n## Development\n\n\`\`\`bash\nnpm run dev  # Watch mode\nnpm run build  # Build for production\n\`\`\`\n`
    };
    Object.entries(files).forEach(([filename, content]) => {
        if (content) {
            const filePath = path_1.default.join(projectDir, filename);
            fs_extra_1.default.ensureDirSync(path_1.default.dirname(filePath));
            fs_extra_1.default.writeFileSync(filePath, content);
        }
    });
    console.log(chalk_1.default.green('✅ CLI tool project files created'));
}
function createLibrary(projectDir, options) {
    console.log(chalk_1.default.cyan('Setting up library...'));
    const files = {
        'package.json': JSON.stringify({
            name: path_1.default.basename(projectDir),
            version: '0.1.0',
            type: 'module',
            main: './dist/index.js',
            types: './dist/index.d.ts',
            exports: {
                '.': {
                    import: './dist/index.js',
                    require: './dist/index.cjs'
                }
            },
            scripts: {
                build: 'tsc',
                dev: 'tsx watch src/index.ts',
                test: 'jest'
            },
            devDependencies: {
                '@types/node': '^20.0.0',
                typescript: '^5.0.0',
                tsx: '^4.0.0',
                '@types/jest': '^29.0.0',
                jest: '^29.0.0'
            }
        }, null, 2),
        'src/index.ts': `/**
 * ${path_1.default.basename(projectDir)} - Library created with DevFlow CLI
 */

/**
 * Example function that returns a greeting
 */
export function greet(name: string = 'World'): string {
  return \`Hello, \${name}!\`;
}

/**
 * Example utility function
 */
export function add(a: number, b: number): number {
  return a + b;
}

export default {
  greet,
  add
};`,
        'tsconfig.json': JSON.stringify({
            compilerOptions: {
                target: 'ES2022',
                module: 'NodeNext',
                moduleResolution: 'NodeNext',
                outDir: './dist',
                rootDir: './src',
                declaration: true,
                declarationMap: true,
                sourceMap: true,
                strict: true,
                esModuleInterop: true,
                skipLibCheck: true
            },
            include: ['src/**/*'],
            exclude: ['node_modules', 'dist']
        }, null, 2),
        'README.md': `# ${path_1.default.basename(projectDir)}\n\nLibrary created with DevFlow CLI.\n\n## Installation\n\n\`\`\`bash\nnpm install ${path_1.default.basename(projectDir)}\n\`\`\`\n\n## Usage\n\n\`\`\`typescript\nimport { greet, add } from '${path_1.default.basename(projectDir)}';\n\nconsole.log(greet('Developer')); // Hello, Developer!\nconsole.log(add(2, 3)); // 5\n\`\`\`\n\n## Development\n\n\`\`\`bash\nnpm run dev  # Watch mode\nnpm run build  # Build for production\nnpm test  # Run tests\n\`\`\`\n`
    };
    Object.entries(files).forEach(([filename, content]) => {
        if (content) {
            const filePath = path_1.default.join(projectDir, filename);
            fs_extra_1.default.ensureDirSync(path_1.default.dirname(filePath));
            fs_extra_1.default.writeFileSync(filePath, content);
        }
    });
    console.log(chalk_1.default.green('✅ Library project files created'));
}
function createStaticSite(projectDir, options) {
    console.log(chalk_1.default.cyan('Setting up static site...'));
    const files = {
        'index.html': `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${path_1.default.basename(projectDir)}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.6; padding: 2rem; }
        .container { max-width: 800px; margin: 0 auto; }
        h1 { color: #333; margin-bottom: 1rem; }
        p { color: #666; margin-bottom: 2rem; }
    </style>
</head>
<body>
    <div class="container">
        <h1>${path_1.default.basename(projectDir)}</h1>
        <p>Static site created with DevFlow CLI</p>
    </div>
</body>
</html>`,
        'README.md': `# ${path_1.default.basename(projectDir)}\n\nStatic site created with DevFlow CLI.\n\n## Getting Started\n\nOpen \`index.html\` in your browser.\n\n## Deployment\n\nThis site can be deployed to:\n- GitHub Pages\n- Netlify\n- Vercel\n- Cloudflare Pages\n\n## Development\n\nAdd CSS to \`style.css\` and JavaScript to \`script.js\`.\n`
    };
    Object.entries(files).forEach(([filename, content]) => {
        if (content) {
            fs_extra_1.default.writeFileSync(path_1.default.join(projectDir, filename), content);
        }
    });
    console.log(chalk_1.default.green('✅ Static site files created'));
}
function createVueApp(projectDir, options) {
    console.log(chalk_1.default.cyan('Setting up Vue.js project...'));
    const files = {
        'package.json': JSON.stringify({
            name: path_1.default.basename(projectDir),
            version: '0.1.0',
            scripts: {
                dev: 'vite',
                build: 'vite build',
                preview: 'vite preview',
                lint: 'eslint .'
            },
            dependencies: {
                'vue': '^3.3.0'
            },
            devDependencies: {
                '@vitejs/plugin-vue': '^4.0.0',
                '@vue/eslint-config-prettier': '^8.0.0',
                '@vue/tsconfig': '^0.4.0',
                'typescript': '^5.0.0',
                'vite': '^4.0.0',
                'vue-tsc': '^1.0.0'
            }
        }, null, 2),
        'vite.config.js': `import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()]
})`,
        'src/main.js': `import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')`,
        'src/App.vue': `<template>
  <div id="app">
    <h1>{{ title }}</h1>
    <p>Created with DevFlow CLI</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const title = ref('${path_1.default.basename(projectDir)}')
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>`,
        'README.md': `# ${path_1.default.basename(projectDir)}\n\nVue.js project created with DevFlow CLI.\n\n## Getting Started\n\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n\nOpen [http://localhost:5173](http://localhost:5173) in your browser.\n`
    };
    Object.entries(files).forEach(([filename, content]) => {
        if (content) {
            const filePath = path_1.default.join(projectDir, filename);
            fs_extra_1.default.ensureDirSync(path_1.default.dirname(filePath));
            fs_extra_1.default.writeFileSync(filePath, content);
        }
    });
    console.log(chalk_1.default.green('✅ Vue.js project files created'));
}
function createSvelteApp(projectDir, options) {
    console.log(chalk_1.default.cyan('Setting up Svelte project...'));
    const files = {
        'package.json': JSON.stringify({
            name: path_1.default.basename(projectDir),
            version: '0.1.0',
            scripts: {
                dev: 'vite',
                build: 'vite build',
                preview: 'vite preview',
                check: 'svelte-check'
            },
            devDependencies: {
                '@sveltejs/vite-plugin-svelte': '^2.0.0',
                'svelte': '^4.0.0',
                'svelte-check': '^3.0.0',
                'typescript': '^5.0.0',
                'vite': '^4.0.0'
            }
        }, null, 2),
        'vite.config.js': `import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

export default defineConfig({
  plugins: [svelte()]
})`,
        'src/main.js': `import './app.css'
import App from './App.svelte'

const app = new App({
  target: document.getElementById('app')
})

export default app`,
        'src/App.svelte': `<script>
  let name = '${path_1.default.basename(projectDir)}'
</script>

<main>
  <h1>{name}</h1>
  <p>Created with DevFlow CLI</p>
</main>

<style>
  main {
    text-align: center;
    padding: 1em;
    max-width: 240px;
    margin: 0 auto;
  }
</style>`,
        'README.md': `# ${path_1.default.basename(projectDir)}\n\nSvelte project created with DevFlow CLI.\n\n## Getting Started\n\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n\nOpen [http://localhost:5173](http://localhost:5173) in your browser.\n`
    };
    Object.entries(files).forEach(([filename, content]) => {
        if (content) {
            const filePath = path_1.default.join(projectDir, filename);
            fs_extra_1.default.ensureDirSync(path_1.default.dirname(filePath));
            fs_extra_1.default.writeFileSync(filePath, content);
        }
    });
    console.log(chalk_1.default.green('✅ Svelte project files created'));
}
function createPythonApi(projectDir, options) {
    console.log(chalk_1.default.cyan('Setting up Python API project...'));
    const files = {
        'requirements.txt': `fastapi==0.104.0
uvicorn[standard]==0.24.0
pydantic==2.4.0
python-dotenv==1.0.0`,
        'main.py': `from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="${path_1.default.basename(projectDir)} API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class HealthResponse(BaseModel):
    status: str
    service: str
    version: str = "1.0.0"

@app.get("/")
async def root():
    return {"message": "Welcome to ${path_1.default.basename(projectDir)} API"}

@app.get("/health")
async def health() -> HealthResponse:
    return HealthResponse(status="ok", service="${path_1.default.basename(projectDir)}")

@app.get("/api/v1/hello")
async def hello(name: str = "World"):
    return {"message": f"Hello, {name}!"}

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", "8000"))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)`,
        '.env.example': `PORT=8000
DEBUG=true
API_KEY=your_secret_key_here`,
        'README.md': `# ${path_1.default.basename(projectDir)}\n\nPython FastAPI project created with DevFlow CLI.\n\n## Getting Started\n\n1. Create virtual environment:\n\`\`\`bash\npython -m venv venv\nsource venv/bin/activate  # On Windows: venv\\Scripts\\activate\n\`\`\`\n\n2. Install dependencies:\n\`\`\`bash\npip install -r requirements.txt\n\`\`\`\n\n3. Run the server:\n\`\`\`bash\npython main.py\n\`\`\`\n\nOpen [http://localhost:8000/docs](http://localhost:8000/docs) for API documentation.\n`
    };
    Object.entries(files).forEach(([filename, content]) => {
        if (content) {
            const filePath = path_1.default.join(projectDir, filename);
            fs_extra_1.default.ensureDirSync(path_1.default.dirname(filePath));
            fs_extra_1.default.writeFileSync(filePath, content);
        }
    });
    console.log(chalk_1.default.green('✅ Python API project files created'));
}
//# sourceMappingURL=create.js.map