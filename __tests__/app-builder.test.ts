/**
 * @tests AppBuilder
 * @description Tests for the core app builder.
 */

import { AppBuilder } from '../src/builder/app-builder';
import type { AppDefinition } from '../src/types';

describe('AppBuilder', () => {
  let builder: AppBuilder;

  beforeEach(() => {
    builder = new AppBuilder();
  });

  describe('create()', () => {
    it('should create a new app with default settings', () => {
      const app = builder.create('Test App', 'A test application');

      expect(app.name).toBe('Test App');
      expect(app.description).toBe('A test application');
      expect(app.id).toBeDefined();
      expect(app.version).toBe('1.0.0');
      expect(app.components).toHaveLength(0);
      expect(app.settings.title).toBe('Test App');
    });

    it('should accept custom settings', () => {
      const app = builder.create('Test', 'Desc', {
        authEnabled: true,
        database: 'postgres',
      });

      expect(app.settings.authEnabled).toBe(true);
      expect(app.settings.database).toBe('postgres');
    });

    it('should generate unique IDs', () => {
      const app1 = builder.create('App 1', 'Desc');
      const app2 = builder.create('App 2', 'Desc');

      expect(app1.id).not.toBe(app2.id);
    });
  });

  describe('createFromTemplate()', () => {
    it('should create an app from intake-form template', () => {
      const app = builder.createFromTemplate('intake-form', {
        name: 'Housing Intake',
      });

      expect(app.name).toBe('Housing Intake');
      expect(app.templateId).toBe('intake-form');
    });

    it('should create components from fields', () => {
      const app = builder.createFromTemplate('intake-form', {
        name: 'Test Form',
        fields: [
          { type: 'text', label: 'Name', required: true },
          { type: 'select', label: 'Type', options: ['A', 'B'] },
        ],
      });

      expect(app.components.length).toBeGreaterThanOrEqual(2);
    });

    it('should throw for unknown templates', () => {
      expect(() => {
        builder.createFromTemplate('nonexistent', { name: 'Test' });
      }).toThrow('Template not found');
    });
  });

  describe('addComponent()', () => {
    it('should add a component to an app', () => {
      const app = builder.create('Test', 'Desc');
      const component = builder.addComponent(app.id, 'field-text', { label: 'Name' });

      expect(component.componentId).toBe('field-text');
      expect(component.props.label).toBe('Name');
      expect(app.components).toContain(component);
    });

    it('should auto-increment order', () => {
      const app = builder.create('Test', 'Desc');
      const c1 = builder.addComponent(app.id, 'field-text', {});
      const c2 = builder.addComponent(app.id, 'field-text', {});

      expect(c2.order).toBeGreaterThan(c1.order);
    });

    it('should throw for nonexistent app', () => {
      expect(() => {
        builder.addComponent('nonexistent', 'field-text', {});
      }).toThrow('App not found');
    });
  });

  describe('removeComponent()', () => {
    it('should remove a component from an app', () => {
      const app = builder.create('Test', 'Desc');
      const component = builder.addComponent(app.id, 'field-text', {});

      builder.removeComponent(app.id, component.id);

      expect(app.components).not.toContain(component);
    });
  });

  describe('save() and load()', () => {
    it('should serialize and deserialize an app', () => {
      const app = builder.create('Test', 'Desc');
      builder.addComponent(app.id, 'field-text', { label: 'Name' });

      const json = builder.save(app.id);
      const loaded = builder.load(json);

      expect(loaded.name).toBe('Test');
      expect(loaded.components).toHaveLength(1);
    });

    it('should produce valid JSON', () => {
      const app = builder.create('Test', 'Desc');
      const json = builder.save(app.id);

      expect(() => JSON.parse(json)).not.toThrow();
    });
  });
});
