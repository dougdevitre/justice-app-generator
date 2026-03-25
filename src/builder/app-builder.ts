/**
 * @module AppBuilder
 * @description Core app builder that creates, edits, saves, and loads
 * justice application definitions. Manages the lifecycle of an app
 * from template selection through configuration to code generation.
 */

import { ComponentRegistry } from '../components-palette/component-registry';
import type {
  AppDefinition,
  PlacedComponent,
  AppSettings,
  TemplateDefinition,
  LayoutConfig,
} from '../types';

/**
 * Default app settings for new applications
 */
const DEFAULT_SETTINGS: AppSettings = {
  primaryColor: '#2563eb',
  title: 'Justice App',
  authEnabled: false,
  roles: ['admin', 'staff', 'client'],
  database: 'sqlite',
  apiEnabled: true,
};

/**
 * Default layout configuration
 */
const DEFAULT_LAYOUT: LayoutConfig = {
  type: 'grid',
  columns: 12,
  gap: 16,
  padding: 24,
  maxWidth: '1200px',
};

/**
 * AppBuilder creates and manages justice application definitions.
 * It provides methods for creating apps from templates, adding/removing
 * components, configuring settings, and serializing to JSON.
 *
 * @example
 * ```typescript
 * const builder = new AppBuilder();
 * const app = builder.createFromTemplate('intake-form', {
 *   name: 'Housing Intake',
 *   description: 'Housing assistance intake form',
 * });
 * builder.addComponent(app.id, 'text-input', { label: 'Full Name' });
 * const json = builder.save(app.id);
 * ```
 */
export class AppBuilder {
  private apps: Map<string, AppDefinition> = new Map();
  private registry: ComponentRegistry;

  /**
   * Create a new AppBuilder.
   * @param registry - Component registry to use (creates default if omitted)
   */
  constructor(registry?: ComponentRegistry) {
    this.registry = registry || new ComponentRegistry();
  }

  /**
   * Create a new blank app definition.
   *
   * @param name - App name
   * @param description - App description
   * @param settings - Optional settings override
   * @returns The created app definition
   */
  create(name: string, description: string, settings?: Partial<AppSettings>): AppDefinition {
    const app: AppDefinition = {
      id: this.generateId(),
      name,
      description,
      version: '1.0.0',
      layout: { ...DEFAULT_LAYOUT },
      components: [],
      settings: { ...DEFAULT_SETTINGS, title: name, ...settings },
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.apps.set(app.id, app);
    return app;
  }

  /**
   * Create a new app from a pre-built template.
   *
   * @param templateId - Template identifier
   * @param overrides - Properties to override from the template
   * @returns The created app definition
   */
  createFromTemplate(
    templateId: string,
    overrides: { name: string; description?: string; fields?: Array<{ type: string; label: string; required?: boolean; options?: string[] }> }
  ): AppDefinition {
    const template = this.getBuiltinTemplate(templateId);
    const app = this.create(
      overrides.name,
      overrides.description || template.description,
      template.defaultSettings
    );

    app.templateId = templateId;

    // If fields are provided, create components for each
    if (overrides.fields) {
      for (const field of overrides.fields) {
        this.addComponent(app.id, `field-${field.type}`, {
          label: field.label,
          required: field.required || false,
          options: field.options,
        });
      }
    }

    // Apply template's pre-placed components
    if (template.appDefinition.components) {
      app.components.push(...template.appDefinition.components);
    }

    return app;
  }

  /**
   * Add a component to an app's canvas.
   *
   * @param appId - The app to add the component to
   * @param componentId - The component definition ID
   * @param props - Instance props for this component
   * @param parentId - Parent component ID (null for root)
   * @returns The placed component instance
   */
  addComponent(
    appId: string,
    componentId: string,
    props: Record<string, unknown> = {},
    parentId: string | null = null
  ): PlacedComponent {
    const app = this.getApp(appId);
    const existingCount = app.components.length;

    const placed: PlacedComponent = {
      id: `pc-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      componentId,
      parentId,
      position: { x: 0, y: existingCount * 80, width: 12, height: 1 },
      props,
      order: existingCount,
    };

    app.components.push(placed);
    app.updatedAt = new Date();
    return placed;
  }

  /**
   * Remove a component from an app.
   *
   * @param appId - The app ID
   * @param componentInstanceId - The placed component instance ID
   */
  removeComponent(appId: string, componentInstanceId: string): void {
    const app = this.getApp(appId);
    app.components = app.components.filter((c) => c.id !== componentInstanceId);
    app.updatedAt = new Date();
  }

  /**
   * Update settings for an app.
   *
   * @param appId - The app ID
   * @param settings - Partial settings to merge
   */
  updateSettings(appId: string, settings: Partial<AppSettings>): void {
    const app = this.getApp(appId);
    app.settings = { ...app.settings, ...settings };
    app.updatedAt = new Date();
  }

  /**
   * Serialize an app definition to JSON.
   *
   * @param appId - The app ID
   * @returns JSON string of the app definition
   */
  save(appId: string): string {
    const app = this.getApp(appId);
    return JSON.stringify(app, null, 2);
  }

  /**
   * Load an app definition from JSON.
   *
   * @param json - JSON string of an app definition
   * @returns The loaded app definition
   */
  load(json: string): AppDefinition {
    const app = JSON.parse(json) as AppDefinition;
    app.createdAt = new Date(app.createdAt);
    app.updatedAt = new Date(app.updatedAt);
    this.apps.set(app.id, app);
    return app;
  }

  /**
   * Get an app definition by ID.
   *
   * @param appId - The app ID
   * @returns The app definition
   * @throws Error if app not found
   */
  getApp(appId: string): AppDefinition {
    const app = this.apps.get(appId);
    if (!app) throw new Error(`App not found: ${appId}`);
    return app;
  }

  /**
   * List all loaded app definitions.
   * @returns Array of app definitions
   */
  listApps(): AppDefinition[] {
    return Array.from(this.apps.values());
  }

  /**
   * Get a built-in template by ID.
   * @param templateId - Template identifier
   * @returns Template definition
   */
  private getBuiltinTemplate(templateId: string): TemplateDefinition {
    const templates: Record<string, TemplateDefinition> = {
      'intake-form': {
        id: 'intake-form',
        name: 'Intake Form',
        description: 'Client intake form with validation and submission',
        category: 'intake',
        appDefinition: { components: [] },
        requiredComponents: ['form-container', 'text-input', 'submit-button'],
        defaultSettings: { authEnabled: false, database: 'sqlite', apiEnabled: true },
      },
      'case-tracker': {
        id: 'case-tracker',
        name: 'Case Tracker',
        description: 'Case management dashboard with status tracking',
        category: 'tracker',
        appDefinition: { components: [] },
        requiredComponents: ['data-table', 'status-badge', 'filter-bar'],
        defaultSettings: { authEnabled: true, database: 'postgres', apiEnabled: true },
      },
      'doc-generator': {
        id: 'doc-generator',
        name: 'Document Generator',
        description: 'Template-based document generation',
        category: 'generator',
        appDefinition: { components: [] },
        requiredComponents: ['template-editor', 'variable-input', 'pdf-preview'],
        defaultSettings: { authEnabled: true, database: 'sqlite', apiEnabled: true },
      },
    };

    const template = templates[templateId];
    if (!template) throw new Error(`Template not found: ${templateId}`);
    return template;
  }

  private generateId(): string {
    return `app-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  }
}
