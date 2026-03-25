/**
 * @module @justice-os/app-generator/types
 * @description Core type definitions for the Justice App Generator.
 * Covers app definitions, components, code generation, and deployment.
 */

/** Supported UI frameworks for code generation */
export type Framework = 'react' | 'next';

/** Supported styling approaches */
export type StylingOption = 'tailwind' | 'css' | 'styled-components';

/** Supported database targets */
export type DatabaseOption = 'sqlite' | 'postgres' | 'none';

/** Deployment targets */
export type DeployTarget = 'vercel' | 'docker' | 'static';

/** Component categories in the palette */
export type ComponentCategory = 'form' | 'layout' | 'display' | 'navigation' | 'data';

/** Component source origin */
export type ComponentSource = 'builtin' | 'justice-os' | 'custom';

/** Template categories */
export type TemplateCategory = 'intake' | 'tracker' | 'generator' | 'dashboard' | 'directory';

/** Deployment status */
export type DeployStatus = 'pending' | 'deploying' | 'live' | 'failed';

/**
 * Complete app definition — the portable JSON artifact
 */
export interface AppDefinition {
  /** Unique app ID */
  id: string;
  /** Human-readable app name */
  name: string;
  /** App description */
  description: string;
  /** Template this app was based on (if any) */
  templateId?: string;
  /** Semantic version */
  version: string;
  /** Layout configuration */
  layout: LayoutConfig;
  /** Placed components with configuration */
  components: PlacedComponent[];
  /** App-level settings */
  settings: AppSettings;
  /** Creator ID */
  authorId?: string;
  /** Creation timestamp */
  createdAt: Date;
  /** Last update timestamp */
  updatedAt: Date;
}

/**
 * Layout configuration for the app canvas
 */
export interface LayoutConfig {
  /** Layout type */
  type: 'grid' | 'flex' | 'freeform';
  /** Number of columns (for grid) */
  columns?: number;
  /** Gap between items in pixels */
  gap?: number;
  /** Padding in pixels */
  padding?: number;
  /** Maximum width */
  maxWidth?: string;
}

/**
 * A component placed on the builder canvas
 */
export interface PlacedComponent {
  /** Unique instance ID */
  id: string;
  /** Component definition ID */
  componentId: string;
  /** Parent component ID (null for root-level) */
  parentId: string | null;
  /** Position and size */
  position: { x: number; y: number; width: number; height: number };
  /** Configured props for this instance */
  props: Record<string, unknown>;
  /** Display order within parent */
  order: number;
}

/**
 * App-level settings
 */
export interface AppSettings {
  /** Primary color theme */
  primaryColor: string;
  /** App title displayed in header */
  title: string;
  /** Whether to include authentication */
  authEnabled: boolean;
  /** Available roles */
  roles: string[];
  /** Database configuration */
  database: DatabaseOption;
  /** Whether to include API routes */
  apiEnabled: boolean;
  /** Custom CSS overrides */
  customCss?: string;
}

/**
 * Component definition in the registry
 */
export interface ComponentDefinition {
  /** Unique component ID */
  id: string;
  /** Display name */
  name: string;
  /** Description of the component */
  description: string;
  /** Category for palette organization */
  category: ComponentCategory;
  /** Where this component comes from */
  source: ComponentSource;
  /** JSON Schema for component props */
  propSchema: Record<string, PropDefinition>;
  /** Default prop values */
  defaultProps: Record<string, unknown>;
  /** Whether this component can contain children */
  isContainer: boolean;
  /** Which component types can be children */
  allowedChildren: string[];
  /** Handlebars template for React code generation */
  renderTemplate: string;
  /** Icon name for the palette */
  icon: string;
}

/**
 * Definition of a single component prop
 */
export interface PropDefinition {
  /** Prop data type */
  type: 'string' | 'number' | 'boolean' | 'select' | 'array' | 'object';
  /** Display label */
  label: string;
  /** Description */
  description?: string;
  /** Default value */
  defaultValue?: unknown;
  /** Whether the prop is required */
  required?: boolean;
  /** Options for select type */
  options?: Array<{ label: string; value: string }>;
}

/**
 * App template definition
 */
export interface TemplateDefinition {
  /** Template ID */
  id: string;
  /** Template name */
  name: string;
  /** Description */
  description: string;
  /** Template category */
  category: TemplateCategory;
  /** The pre-built app definition */
  appDefinition: Partial<AppDefinition>;
  /** Components required by this template */
  requiredComponents: string[];
  /** Default settings */
  defaultSettings: Partial<AppSettings>;
  /** Thumbnail image URL */
  thumbnail?: string;
}

/**
 * Configuration for code generation
 */
export interface GenerationConfig {
  /** UI framework */
  framework: Framework;
  /** Styling approach */
  styling: StylingOption;
  /** Database target */
  database: DatabaseOption;
  /** Output directory */
  outputDir?: string;
  /** Whether to format with Prettier */
  formatOutput?: boolean;
}

/**
 * A generated file in the output
 */
export interface GeneratedFile {
  /** Relative file path */
  path: string;
  /** File content */
  content: string;
  /** File type */
  type: 'component' | 'api' | 'schema' | 'config' | 'style' | 'test';
}

/**
 * Complete output of code generation
 */
export interface GeneratedOutput {
  /** Output ID */
  id: string;
  /** Source app definition ID */
  appId: string;
  /** Generation configuration used */
  config: GenerationConfig;
  /** Generated files */
  files: GeneratedFile[];
  /** Generated package.json content */
  packageJson: Record<string, unknown>;
  /** Timestamp */
  generatedAt: Date;
}

/**
 * Deployment configuration
 */
export interface DeployConfig {
  /** Target platform */
  target: DeployTarget;
  /** Project name on the platform */
  projectName?: string;
  /** Environment variables to set */
  envVars?: Record<string, string>;
  /** Custom domain */
  domain?: string;
}

/**
 * Deployment result
 */
export interface DeployResult {
  /** Deployment ID */
  id: string;
  /** Current status */
  status: DeployStatus;
  /** Live URL (if deployed) */
  url?: string;
  /** Error message (if failed) */
  error?: string;
  /** Timestamp */
  deployedAt: Date;
}
