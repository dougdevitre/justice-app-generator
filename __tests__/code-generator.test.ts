/**
 * @tests CodeGenerator
 * @description Tests for the code generation pipeline.
 */

import { CodeGenerator } from '../src/codegen/code-generator';
import { AppBuilder } from '../src/builder/app-builder';
import type { AppDefinition } from '../src/types';

describe('CodeGenerator', () => {
  let generator: CodeGenerator;
  let builder: AppBuilder;

  beforeEach(() => {
    generator = new CodeGenerator();
    builder = new AppBuilder();
  });

  function createTestApp(): AppDefinition {
    const app = builder.create('Test App', 'A test application');
    builder.addComponent(app.id, 'field-text', { label: 'Name' });
    builder.addComponent(app.id, 'submit-button', { text: 'Submit' });
    return app;
  }

  describe('generate()', () => {
    it('should generate files from an app definition', async () => {
      const app = createTestApp();
      const output = await generator.generate(app);

      expect(output.files.length).toBeGreaterThan(0);
      expect(output.appId).toBe(app.id);
      expect(output.generatedAt).toBeInstanceOf(Date);
    });

    it('should generate React component files', async () => {
      const app = createTestApp();
      const output = await generator.generate(app, { framework: 'react' });

      const componentFiles = output.files.filter((f) => f.type === 'component');
      expect(componentFiles.length).toBeGreaterThan(0);
      expect(componentFiles.some((f) => f.path.includes('App.tsx'))).toBe(true);
    });

    it('should generate API routes when enabled', async () => {
      const app = createTestApp();
      app.settings.apiEnabled = true;

      const output = await generator.generate(app);
      const apiFiles = output.files.filter((f) => f.type === 'api');
      expect(apiFiles.length).toBeGreaterThan(0);
    });

    it('should skip API routes when disabled', async () => {
      const app = createTestApp();
      app.settings.apiEnabled = false;

      const output = await generator.generate(app);
      const apiFiles = output.files.filter((f) => f.type === 'api');
      expect(apiFiles).toHaveLength(0);
    });

    it('should generate database schema', async () => {
      const app = createTestApp();
      const output = await generator.generate(app, { database: 'sqlite' });

      const schemaFiles = output.files.filter((f) => f.type === 'schema');
      expect(schemaFiles.length).toBeGreaterThan(0);
    });

    it('should skip schema when database is none', async () => {
      const app = createTestApp();
      const output = await generator.generate(app, { database: 'none' });

      const schemaFiles = output.files.filter((f) => f.type === 'schema');
      expect(schemaFiles).toHaveLength(0);
    });

    it('should generate config files', async () => {
      const app = createTestApp();
      const output = await generator.generate(app);

      const configFiles = output.files.filter((f) => f.type === 'config');
      expect(configFiles.length).toBeGreaterThan(0);
      expect(configFiles.some((f) => f.path.includes('tsconfig'))).toBe(true);
    });

    it('should generate package.json', async () => {
      const app = createTestApp();
      const output = await generator.generate(app);

      expect(output.packageJson).toBeDefined();
      expect(output.packageJson.name).toBe('test-app');
    });
  });

  describe('validate()', () => {
    it('should reject apps without a name', () => {
      const app = createTestApp();
      app.name = '';

      const errors = generator.validate(app);
      expect(errors.length).toBeGreaterThan(0);
    });

    it('should reject apps without components', () => {
      const app = builder.create('Empty', 'No components');

      const errors = generator.validate(app);
      expect(errors).toContain('App must have at least one component');
    });

    it('should accept valid apps', () => {
      const app = createTestApp();

      const errors = generator.validate(app);
      expect(errors).toHaveLength(0);
    });
  });
});
