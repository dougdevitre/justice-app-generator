/**
 * @module CodeGenerator
 * @description Orchestrates the full code generation pipeline — takes an
 * AppDefinition and produces a deployable React application with API routes,
 * database schema, and configuration files.
 */

import { ReactGenerator } from './react-generator';
import { ApiGenerator } from './api-generator';
import { SchemaGenerator } from './schema-generator';
import type {
  AppDefinition,
  GenerationConfig,
  GeneratedOutput,
  GeneratedFile,
} from '../types';

/**
 * Default generation configuration
 */
const DEFAULT_CONFIG: GenerationConfig = {
  framework: 'react',
  styling: 'tailwind',
  database: 'sqlite',
  formatOutput: true,
};

/**
 * CodeGenerator transforms an AppDefinition JSON into a complete,
 * deployable application with React components, API routes, and
 * database schema.
 *
 * @example
 * ```typescript
 * const generator = new CodeGenerator();
 * const output = await generator.generate(appDefinition, {
 *   framework: 'react',
 *   styling: 'tailwind',
 *   database: 'sqlite',
 * });
 *
 * for (const file of output.files) {
 *   console.log(`${file.path}: ${file.content.length} chars`);
 * }
 * ```
 */
export class CodeGenerator {
  private reactGenerator: ReactGenerator;
  private apiGenerator: ApiGenerator;
  private schemaGenerator: SchemaGenerator;

  constructor() {
    this.reactGenerator = new ReactGenerator();
    this.apiGenerator = new ApiGenerator();
    this.schemaGenerator = new SchemaGenerator();
  }

  /**
   * Generate a complete application from an app definition.
   *
   * @param appDef - The app definition to generate from
   * @param config - Generation configuration options
   * @returns Complete generated output with all files
   */
  async generate(
    appDef: AppDefinition,
    config: Partial<GenerationConfig> = {}
  ): Promise<GeneratedOutput> {
    const fullConfig = { ...DEFAULT_CONFIG, ...config };
    const files: GeneratedFile[] = [];

    // Validate the app definition
    const errors = this.validate(appDef);
    if (errors.length > 0) {
      throw new Error(`Invalid app definition: ${errors.join(', ')}`);
    }

    // Step 1: Generate React components
    const componentFiles = this.reactGenerator.generate(appDef, fullConfig);
    files.push(...componentFiles);

    // Step 2: Generate API routes (if enabled)
    if (appDef.settings.apiEnabled) {
      const apiFiles = this.apiGenerator.generate(appDef, fullConfig);
      files.push(...apiFiles);
    }

    // Step 3: Generate database schema (if not 'none')
    if (fullConfig.database !== 'none') {
      const schemaFiles = this.schemaGenerator.generate(appDef, fullConfig);
      files.push(...schemaFiles);
    }

    // Step 4: Generate configuration files
    const configFiles = this.generateConfigFiles(appDef, fullConfig);
    files.push(...configFiles);

    // Step 5: Generate package.json
    const packageJson = this.generatePackageJson(appDef, fullConfig);

    return {
      id: `gen-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      appId: appDef.id,
      config: fullConfig,
      files,
      packageJson,
      generatedAt: new Date(),
    };
  }

  /**
   * Validate an app definition before generation.
   *
   * @param appDef - The app definition to validate
   * @returns Array of validation error messages
   */
  validate(appDef: AppDefinition): string[] {
    const errors: string[] = [];
    if (!appDef.name) errors.push('App must have a name');
    if (!appDef.id) errors.push('App must have an ID');
    if (!appDef.components || appDef.components.length === 0) {
      errors.push('App must have at least one component');
    }
    return errors;
  }

  /**
   * Generate configuration files (tsconfig, tailwind, etc.)
   */
  private generateConfigFiles(
    appDef: AppDefinition,
    config: GenerationConfig
  ): GeneratedFile[] {
    const files: GeneratedFile[] = [];

    // tsconfig.json
    files.push({
      path: 'tsconfig.json',
      content: JSON.stringify({
        compilerOptions: {
          target: 'es2020',
          module: 'esnext',
          jsx: 'react-jsx',
          strict: true,
          outDir: './dist',
          rootDir: './src',
        },
        include: ['src/**/*'],
      }, null, 2),
      type: 'config',
    });

    // Tailwind config (if using tailwind)
    if (config.styling === 'tailwind') {
      files.push({
        path: 'tailwind.config.js',
        content: `/** @type {import('tailwindcss').Config} */\nmodule.exports = {\n  content: ['./src/**/*.{ts,tsx}'],\n  theme: {\n    extend: {\n      colors: {\n        primary: '${appDef.settings.primaryColor}',\n      },\n    },\n  },\n  plugins: [],\n};`,
        type: 'config',
      });
    }

    return files;
  }

  /**
   * Generate the package.json for the app.
   */
  private generatePackageJson(
    appDef: AppDefinition,
    config: GenerationConfig
  ): Record<string, unknown> {
    const name = appDef.name.toLowerCase().replace(/\s+/g, '-');
    return {
      name,
      version: appDef.version,
      private: true,
      scripts: {
        dev: 'vite',
        build: 'vite build',
        start: 'vite preview',
      },
      dependencies: {
        react: '^18.2.0',
        'react-dom': '^18.2.0',
        ...(config.database === 'sqlite' ? { 'better-sqlite3': '^9.0.0' } : {}),
        ...(config.database === 'postgres' ? { pg: '^8.11.0' } : {}),
      },
      devDependencies: {
        typescript: '^5.3.0',
        vite: '^5.0.0',
        '@vitejs/plugin-react': '^4.2.0',
        ...(config.styling === 'tailwind' ? { tailwindcss: '^3.4.0', autoprefixer: '^10.4.0' } : {}),
      },
    };
  }
}
