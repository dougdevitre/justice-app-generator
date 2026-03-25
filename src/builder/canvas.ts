/**
 * @module Canvas
 * @description Visual drag-and-drop canvas for placing and arranging
 * components in the app builder. Handles layout, snapping, and connections.
 */

import type { PlacedComponent, LayoutConfig } from '../types';

/**
 * Canvas manages the visual layout of components on the builder surface.
 *
 * @example
 * ```typescript
 * const canvas = new Canvas({ type: 'grid', columns: 12 });
 * canvas.placeComponent(component, { x: 0, y: 0 });
 * ```
 */
export class Canvas {
  private layout: LayoutConfig;
  private components: PlacedComponent[] = [];

  constructor(layout: LayoutConfig) {
    this.layout = layout;
  }

  /**
   * Place a component at a specific position on the canvas.
   * @param component - The component to place
   * @param position - Grid position
   */
  placeComponent(component: PlacedComponent, position: { x: number; y: number }): void {
    component.position.x = this.snapToGrid(position.x);
    component.position.y = this.snapToGrid(position.y);
    this.components.push(component);
  }

  /**
   * Move a component to a new position.
   * @param componentId - Component instance ID
   * @param newPosition - New grid position
   */
  moveComponent(componentId: string, newPosition: { x: number; y: number }): void {
    const component = this.components.find((c) => c.id === componentId);
    if (!component) throw new Error(`Component not found: ${componentId}`);
    component.position.x = this.snapToGrid(newPosition.x);
    component.position.y = this.snapToGrid(newPosition.y);
  }

  /**
   * Resize a component.
   * @param componentId - Component instance ID
   * @param size - New width and height
   */
  resizeComponent(componentId: string, size: { width: number; height: number }): void {
    const component = this.components.find((c) => c.id === componentId);
    if (!component) throw new Error(`Component not found: ${componentId}`);
    component.position.width = Math.max(1, Math.min(size.width, this.layout.columns || 12));
    component.position.height = Math.max(1, size.height);
  }

  /**
   * Get all components on the canvas.
   * @returns Array of placed components
   */
  getComponents(): PlacedComponent[] {
    return [...this.components];
  }

  /**
   * Snap a coordinate to the nearest grid position.
   * @param value - Raw coordinate
   * @returns Snapped coordinate
   */
  private snapToGrid(value: number): number {
    const gridSize = this.layout.gap || 16;
    return Math.round(value / gridSize) * gridSize;
  }
}
