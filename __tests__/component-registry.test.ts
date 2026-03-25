/**
 * @tests ComponentRegistry
 * @description Tests for the component registry.
 */

import { ComponentRegistry } from '../src/components-palette/component-registry';
import type { ComponentDefinition } from '../src/types';

describe('ComponentRegistry', () => {
  let registry: ComponentRegistry;

  beforeEach(() => {
    registry = new ComponentRegistry();
  });

  describe('built-in components', () => {
    it('should include form components by default', () => {
      const formComponents = registry.getByCategory('form');
      expect(formComponents.length).toBeGreaterThan(0);
    });

    it('should include text input', () => {
      expect(registry.has('field-text')).toBe(true);
      const textInput = registry.get('field-text');
      expect(textInput.name).toBe('Text Input');
    });

    it('should include submit button', () => {
      expect(registry.has('submit-button')).toBe(true);
    });

    it('should include data table', () => {
      expect(registry.has('data-table')).toBe(true);
    });
  });

  describe('register()', () => {
    it('should register a custom component', () => {
      const custom: ComponentDefinition = {
        id: 'custom-widget',
        name: 'Custom Widget',
        description: 'A custom widget',
        category: 'display',
        source: 'custom',
        propSchema: {},
        defaultProps: {},
        isContainer: false,
        allowedChildren: [],
        renderTemplate: '<div>custom</div>',
        icon: 'star',
      };

      registry.register(custom);

      expect(registry.has('custom-widget')).toBe(true);
      expect(registry.get('custom-widget').name).toBe('Custom Widget');
    });

    it('should reject duplicate IDs', () => {
      expect(() => {
        registry.register({
          id: 'field-text',
          name: 'Duplicate',
          description: '',
          category: 'form',
          source: 'custom',
          propSchema: {},
          defaultProps: {},
          isContainer: false,
          allowedChildren: [],
          renderTemplate: '',
          icon: '',
        });
      }).toThrow('Component already registered');
    });
  });

  describe('get()', () => {
    it('should return a component by ID', () => {
      const component = registry.get('field-text');
      expect(component.id).toBe('field-text');
    });

    it('should throw for unknown IDs', () => {
      expect(() => registry.get('nonexistent')).toThrow('Component not found');
    });
  });

  describe('list()', () => {
    it('should return all components', () => {
      const all = registry.list();
      expect(all.length).toBeGreaterThan(0);
    });
  });

  describe('getByCategory()', () => {
    it('should filter by category', () => {
      const form = registry.getByCategory('form');
      expect(form.every((c) => c.category === 'form')).toBe(true);
    });
  });

  describe('getBySource()', () => {
    it('should filter by source', () => {
      const builtin = registry.getBySource('builtin');
      expect(builtin.every((c) => c.source === 'builtin')).toBe(true);
    });
  });

  describe('validate()', () => {
    it('should return errors for invalid components', () => {
      const errors = registry.validate({
        id: '',
        name: '',
        description: '',
        category: 'form',
        source: 'custom',
        propSchema: {},
        defaultProps: {},
        isContainer: false,
        allowedChildren: [],
        renderTemplate: '',
        icon: '',
      });

      expect(errors.length).toBeGreaterThan(0);
    });
  });

  describe('unregister()', () => {
    it('should remove a component', () => {
      registry.unregister('field-text');
      expect(registry.has('field-text')).toBe(false);
    });
  });
});
