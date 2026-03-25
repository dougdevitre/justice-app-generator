/**
 * @module PropertyEditor
 * @description Manages the configuration of component properties in the
 * builder interface. Validates prop values against component schemas.
 */

import type { PlacedComponent, ComponentDefinition, PropDefinition } from '../types';

/**
 * PropertyEditor handles viewing and editing component props.
 *
 * @example
 * ```typescript
 * const editor = new PropertyEditor();
 * editor.updateProp(component, 'label', 'Full Name');
 * const errors = editor.validate(component, definition);
 * ```
 */
export class PropertyEditor {
  /**
   * Update a single prop on a placed component.
   * @param component - The component instance
   * @param propName - Name of the prop to update
   * @param value - New value
   */
  updateProp(component: PlacedComponent, propName: string, value: unknown): void {
    component.props[propName] = value;
  }

  /**
   * Reset a prop to its default value.
   * @param component - The component instance
   * @param propName - Name of the prop
   * @param definition - Component definition with defaults
   */
  resetProp(component: PlacedComponent, propName: string, definition: ComponentDefinition): void {
    component.props[propName] = definition.defaultProps[propName];
  }

  /**
   * Validate all props against the component's schema.
   * @param component - The component instance
   * @param definition - Component definition with schema
   * @returns Array of validation error messages
   */
  validate(component: PlacedComponent, definition: ComponentDefinition): string[] {
    const errors: string[] = [];

    for (const [name, schema] of Object.entries(definition.propSchema)) {
      const value = component.props[name];
      if (schema.required && (value === undefined || value === null || value === '')) {
        errors.push(`${schema.label} is required`);
      }
      if (value !== undefined && value !== null) {
        const typeError = this.validateType(value, schema);
        if (typeError) errors.push(`${schema.label}: ${typeError}`);
      }
    }

    return errors;
  }

  /**
   * Validate a value against a prop type definition.
   * @param value - The value to validate
   * @param schema - The prop definition
   * @returns Error message or null if valid
   */
  private validateType(value: unknown, schema: PropDefinition): string | null {
    switch (schema.type) {
      case 'string':
        if (typeof value !== 'string') return 'must be a string';
        break;
      case 'number':
        if (typeof value !== 'number') return 'must be a number';
        break;
      case 'boolean':
        if (typeof value !== 'boolean') return 'must be a boolean';
        break;
      case 'select':
        if (schema.options && !schema.options.some((o) => o.value === value)) {
          return `must be one of: ${schema.options.map((o) => o.label).join(', ')}`;
        }
        break;
    }
    return null;
  }
}
