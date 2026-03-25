/**
 * @module ComponentRegistry
 * @description Central registry for all available components. Manages
 * registration, validation, lookup, and categorization of components
 * from built-in, Justice OS, and custom sources.
 */

import type { ComponentDefinition, ComponentCategory, ComponentSource } from '../types';

/**
 * Built-in form components available out of the box
 */
const BUILTIN_COMPONENTS: ComponentDefinition[] = [
  {
    id: 'field-text',
    name: 'Text Input',
    description: 'Single-line text input field',
    category: 'form',
    source: 'builtin',
    propSchema: {
      label: { type: 'string', label: 'Label', required: true },
      placeholder: { type: 'string', label: 'Placeholder' },
      required: { type: 'boolean', label: 'Required', defaultValue: false },
      maxLength: { type: 'number', label: 'Max Length' },
    },
    defaultProps: { label: 'Text Field', placeholder: '', required: false },
    isContainer: false,
    allowedChildren: [],
    renderTemplate: '<input type="text" placeholder="{{placeholder}}" />',
    icon: 'text-cursor',
  },
  {
    id: 'field-textarea',
    name: 'Text Area',
    description: 'Multi-line text input field',
    category: 'form',
    source: 'builtin',
    propSchema: {
      label: { type: 'string', label: 'Label', required: true },
      rows: { type: 'number', label: 'Rows', defaultValue: 4 },
      required: { type: 'boolean', label: 'Required', defaultValue: false },
    },
    defaultProps: { label: 'Text Area', rows: 4, required: false },
    isContainer: false,
    allowedChildren: [],
    renderTemplate: '<textarea rows="{{rows}}"></textarea>',
    icon: 'align-left',
  },
  {
    id: 'field-select',
    name: 'Dropdown Select',
    description: 'Dropdown selection field',
    category: 'form',
    source: 'builtin',
    propSchema: {
      label: { type: 'string', label: 'Label', required: true },
      options: { type: 'array', label: 'Options', required: true },
      required: { type: 'boolean', label: 'Required', defaultValue: false },
    },
    defaultProps: { label: 'Select', options: [], required: false },
    isContainer: false,
    allowedChildren: [],
    renderTemplate: '<select>{{#each options}}<option>{{this}}</option>{{/each}}</select>',
    icon: 'chevron-down',
  },
  {
    id: 'field-phone',
    name: 'Phone Input',
    description: 'Phone number input with formatting',
    category: 'form',
    source: 'builtin',
    propSchema: {
      label: { type: 'string', label: 'Label', required: true },
      required: { type: 'boolean', label: 'Required', defaultValue: false },
    },
    defaultProps: { label: 'Phone Number', required: false },
    isContainer: false,
    allowedChildren: [],
    renderTemplate: '<input type="tel" />',
    icon: 'phone',
  },
  {
    id: 'submit-button',
    name: 'Submit Button',
    description: 'Form submission button',
    category: 'form',
    source: 'builtin',
    propSchema: {
      text: { type: 'string', label: 'Button Text', required: true, defaultValue: 'Submit' },
      variant: { type: 'select', label: 'Variant', options: [
        { label: 'Primary', value: 'primary' },
        { label: 'Secondary', value: 'secondary' },
      ]},
    },
    defaultProps: { text: 'Submit', variant: 'primary' },
    isContainer: false,
    allowedChildren: [],
    renderTemplate: '<button type="submit">{{text}}</button>',
    icon: 'check-circle',
  },
  {
    id: 'form-container',
    name: 'Form Container',
    description: 'Container for form fields with validation',
    category: 'layout',
    source: 'builtin',
    propSchema: {
      action: { type: 'string', label: 'Submit URL' },
      method: { type: 'select', label: 'Method', options: [
        { label: 'POST', value: 'post' },
        { label: 'GET', value: 'get' },
      ]},
    },
    defaultProps: { action: '/api/submit', method: 'post' },
    isContainer: true,
    allowedChildren: ['field-text', 'field-textarea', 'field-select', 'field-phone', 'submit-button'],
    renderTemplate: '<form action="{{action}}" method="{{method}}">{{children}}</form>',
    icon: 'layout',
  },
  {
    id: 'data-table',
    name: 'Data Table',
    description: 'Sortable, filterable data table',
    category: 'data',
    source: 'builtin',
    propSchema: {
      columns: { type: 'array', label: 'Columns', required: true },
      dataSource: { type: 'string', label: 'API Data Source' },
      sortable: { type: 'boolean', label: 'Sortable', defaultValue: true },
    },
    defaultProps: { columns: [], sortable: true },
    isContainer: false,
    allowedChildren: [],
    renderTemplate: '<table>{{columns}}</table>',
    icon: 'table',
  },
];

/**
 * ComponentRegistry manages all available components for the builder.
 * Supports registering, querying, and validating components from
 * multiple sources (built-in, Justice OS, custom).
 *
 * @example
 * ```typescript
 * const registry = new ComponentRegistry();
 * registry.register(myCustomComponent);
 * const formComponents = registry.getByCategory('form');
 * ```
 */
export class ComponentRegistry {
  private components: Map<string, ComponentDefinition> = new Map();

  /**
   * Create a new ComponentRegistry with built-in components pre-loaded.
   */
  constructor() {
    for (const component of BUILTIN_COMPONENTS) {
      this.components.set(component.id, component);
    }
  }

  /**
   * Register a new component definition.
   *
   * @param component - The component definition to register
   * @throws Error if a component with the same ID already exists
   */
  register(component: ComponentDefinition): void {
    if (this.components.has(component.id)) {
      throw new Error(`Component already registered: ${component.id}`);
    }
    this.components.set(component.id, component);
  }

  /**
   * Get a component definition by ID.
   *
   * @param id - Component ID
   * @returns The component definition
   * @throws Error if not found
   */
  get(id: string): ComponentDefinition {
    const component = this.components.get(id);
    if (!component) throw new Error(`Component not found: ${id}`);
    return component;
  }

  /**
   * Check if a component is registered.
   * @param id - Component ID
   * @returns True if registered
   */
  has(id: string): boolean {
    return this.components.has(id);
  }

  /**
   * Get all registered components.
   * @returns Array of all component definitions
   */
  list(): ComponentDefinition[] {
    return Array.from(this.components.values());
  }

  /**
   * Get components filtered by category.
   * @param category - Component category
   * @returns Filtered component definitions
   */
  getByCategory(category: ComponentCategory): ComponentDefinition[] {
    return this.list().filter((c) => c.category === category);
  }

  /**
   * Get components filtered by source.
   * @param source - Component source
   * @returns Filtered component definitions
   */
  getBySource(source: ComponentSource): ComponentDefinition[] {
    return this.list().filter((c) => c.source === source);
  }

  /**
   * Validate that a component definition meets all requirements.
   * @param component - Component to validate
   * @returns Array of validation error messages
   */
  validate(component: ComponentDefinition): string[] {
    const errors: string[] = [];
    if (!component.id) errors.push('Component must have an ID');
    if (!component.name) errors.push('Component must have a name');
    if (!component.category) errors.push('Component must have a category');
    if (!component.renderTemplate) errors.push('Component must have a render template');
    if (component.isContainer && !component.allowedChildren) {
      errors.push('Container components must specify allowed children');
    }
    return errors;
  }

  /**
   * Unregister a component by ID.
   * @param id - Component ID to remove
   */
  unregister(id: string): void {
    this.components.delete(id);
  }
}
