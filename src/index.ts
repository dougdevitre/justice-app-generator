/**
 * @module @justice-os/app-generator
 * @description No-code drag-and-drop builder for justice applications.
 * Create intake forms, workflows, document generators, and dashboards
 * without writing code.
 *
 * @example
 * ```typescript
 * import { AppBuilder, CodeGenerator } from '@justice-os/app-generator';
 *
 * const builder = new AppBuilder();
 * const app = builder.createFromTemplate('intake-form', { name: 'My App' });
 *
 * const generator = new CodeGenerator();
 * const output = await generator.generate(app);
 * ```
 */

export { AppBuilder } from './builder/app-builder';
export { Canvas } from './builder/canvas';
export { PropertyEditor } from './builder/property-editor';

export { ComponentPalette } from './components-palette/palette';
export { ComponentRegistry } from './components-palette/component-registry';

export { CodeGenerator } from './codegen/code-generator';
export { ReactGenerator } from './codegen/react-generator';
export { ApiGenerator } from './codegen/api-generator';
export { SchemaGenerator } from './codegen/schema-generator';

export { PreviewEngine } from './preview/preview-engine';
export { AppTestRunner } from './preview/test-runner';

export { Deployer } from './deploy/deployer';
export { ConfigGenerator } from './deploy/config-generator';

export type {
  Framework,
  StylingOption,
  DatabaseOption,
  DeployTarget,
  ComponentCategory,
  AppDefinition,
  PlacedComponent,
  AppSettings,
  ComponentDefinition,
  TemplateDefinition,
  GenerationConfig,
  GeneratedFile,
  GeneratedOutput,
  DeployConfig,
  DeployResult,
} from './types';
