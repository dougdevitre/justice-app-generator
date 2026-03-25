/**
 * @module ConfigGenerator
 * @description Generates platform-specific configuration files for deployment
 * (vercel.json, Dockerfile, docker-compose.yml, etc.)
 */

import type { DeployTarget, GeneratedOutput, GeneratedFile } from '../types';

/**
 * ConfigGenerator produces deployment configuration files.
 *
 * @example
 * ```typescript
 * const configGen = new ConfigGenerator();
 * const files = configGen.generate('vercel', output);
 * ```
 */
export class ConfigGenerator {
  /**
   * Generate deployment config files for a target platform.
   * @param target - The deployment target
   * @param output - The generated app output
   * @returns Array of configuration files
   */
  generate(target: DeployTarget, output: GeneratedOutput): GeneratedFile[] {
    switch (target) {
      case 'vercel':
        return this.generateVercelConfig();
      case 'docker':
        return this.generateDockerConfig();
      case 'static':
        return [];
      default:
        return [];
    }
  }

  private generateVercelConfig(): GeneratedFile[] {
    return [{
      path: 'vercel.json',
      content: JSON.stringify({
        buildCommand: 'npm run build',
        outputDirectory: 'dist',
        framework: 'vite',
      }, null, 2),
      type: 'config',
    }];
  }

  private generateDockerConfig(): GeneratedFile[] {
    return [
      {
        path: 'Dockerfile',
        content: `FROM node:20-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM node:20-alpine\nWORKDIR /app\nCOPY --from=builder /app/dist ./dist\nCOPY --from=builder /app/package*.json ./\nRUN npm ci --production\nEXPOSE 3000\nCMD ["npm", "start"]\n`,
        type: 'config',
      },
      {
        path: 'docker-compose.yml',
        content: `version: '3.8'\nservices:\n  app:\n    build: .\n    ports:\n      - "3000:3000"\n    environment:\n      - NODE_ENV=production\n`,
        type: 'config',
      },
    ];
  }
}
