/**
 * @module ComponentPalette
 * @description Provides organized access to available components grouped
 * by category. Used by the builder UI to render the component picker sidebar.
 */

import { ComponentRegistry } from './component-registry';
import type { ComponentDefinition, ComponentCategory } from '../types';

/**
 * Grouped components for palette display
 */
export interface PaletteGroup {
  /** Category name */
  category: ComponentCategory;
  /** Display label */
  label: string;
  /** Components in this category */
  components: ComponentDefinition[];
}

/** Display labels for categories */
const CATEGORY_LABELS: Record<ComponentCategory, string> = {
  form: 'Form Fields',
  layout: 'Layout',
  display: 'Display',
  navigation: 'Navigation',
  data: 'Data & Tables',
};

/**
 * ComponentPalette organizes available components into categorized
 * groups for display in the builder sidebar.
 *
 * @example
 * ```typescript
 * const palette = new ComponentPalette(registry);
 * const groups = palette.getGroups();
 * const results = palette.search('input');
 * ```
 */
export class ComponentPalette {
  private registry: ComponentRegistry;

  constructor(registry: ComponentRegistry) {
    this.registry = registry;
  }

  /**
   * Get components organized by category.
   * @returns Array of palette groups
   */
  getGroups(): PaletteGroup[] {
    const categories: ComponentCategory[] = ['form', 'layout', 'display', 'navigation', 'data'];

    return categories
      .map((category) => ({
        category,
        label: CATEGORY_LABELS[category],
        components: this.registry.getByCategory(category),
      }))
      .filter((group) => group.components.length > 0);
  }

  /**
   * Search components by name or description.
   * @param query - Search query
   * @returns Matching component definitions
   */
  search(query: string): ComponentDefinition[] {
    const lower = query.toLowerCase();
    return this.registry.list().filter(
      (c) =>
        c.name.toLowerCase().includes(lower) ||
        c.description.toLowerCase().includes(lower)
    );
  }
}
