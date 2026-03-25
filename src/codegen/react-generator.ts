/**
 * @module ReactGenerator
 * @description Generates React component files from an app definition.
 * Produces typed, accessible components using Justice OS patterns.
 */

import type { AppDefinition, GenerationConfig, GeneratedFile } from '../types';

/**
 * ReactGenerator produces React component source files from app definitions.
 *
 * @example
 * ```typescript
 * const generator = new ReactGenerator();
 * const files = generator.generate(appDef, config);
 * ```
 */
export class ReactGenerator {
  /**
   * Generate React component files from an app definition.
   * @param appDef - The app definition
   * @param config - Generation configuration
   * @returns Array of generated component files
   */
  generate(appDef: AppDefinition, config: GenerationConfig): GeneratedFile[] {
    const files: GeneratedFile[] = [];

    // Generate App.tsx entry point
    files.push(this.generateAppEntry(appDef));

    // Generate component for each placed component
    for (const component of appDef.components) {
      files.push(this.generateComponent(component.componentId, component.props));
    }

    return files;
  }

  /**
   * Generate the App.tsx entry file.
   */
  private generateAppEntry(appDef: AppDefinition): GeneratedFile {
    const imports = appDef.components
      .map((c) => {
        const name = this.componentIdToName(c.componentId);
        return `import { ${name} } from './components/${name}';`;
      })
      .join('\n');

    const content = `import React from 'react';\n${imports}\n\nexport const App: React.FC = () => {\n  return (\n    <div className="app">\n      <h1>${appDef.settings.title}</h1>\n      {/* Generated components */}\n    </div>\n  );\n};\n`;

    return { path: 'src/App.tsx', content, type: 'component' };
  }

  /**
   * Generate a single component file.
   */
  private generateComponent(componentId: string, props: Record<string, unknown>): GeneratedFile {
    const name = this.componentIdToName(componentId);
    const content = `import React from 'react';\n\nexport interface ${name}Props {\n  // Generated props\n}\n\nexport const ${name}: React.FC<${name}Props> = (props) => {\n  return (\n    <div data-component="${componentId}">\n      {/* ${name} implementation */}\n    </div>\n  );\n};\n`;

    return { path: `src/components/${name}.tsx`, content, type: 'component' };
  }

  /**
   * Convert a component ID to a PascalCase component name.
   */
  private componentIdToName(id: string): string {
    return id.split('-').map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join('');
  }
}
