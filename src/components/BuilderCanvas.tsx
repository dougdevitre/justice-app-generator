/**
 * @module BuilderCanvas
 * @description React component providing the visual drag-and-drop
 * canvas for building justice applications.
 */

import React, { useState, useCallback } from 'react';
import type { PlacedComponent, LayoutConfig } from '../types';

/**
 * Props for the BuilderCanvas component
 */
export interface BuilderCanvasProps {
  /** Layout configuration */
  layout: LayoutConfig;
  /** Placed components to render */
  components: PlacedComponent[];
  /** Callback when a component is moved */
  onMove?: (componentId: string, position: { x: number; y: number }) => void;
  /** Callback when a component is selected */
  onSelect?: (componentId: string) => void;
  /** Custom CSS class name */
  className?: string;
}

/**
 * BuilderCanvas provides the visual drag-and-drop surface for placing
 * and arranging components in the app builder.
 *
 * @example
 * ```tsx
 * <BuilderCanvas
 *   layout={{ type: 'grid', columns: 12 }}
 *   components={placedComponents}
 *   onMove={(id, pos) => handleMove(id, pos)}
 * />
 * ```
 */
export const BuilderCanvas: React.FC<BuilderCanvasProps> = ({
  layout,
  components,
  onMove,
  onSelect,
  className,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const handleSelect = useCallback((id: string) => {
    setSelectedId(id);
    onSelect?.(id);
  }, [onSelect]);

  const handleDragEnd = useCallback((id: string, x: number, y: number) => {
    setDraggedId(null);
    onMove?.(id, { x, y });
  }, [onMove]);

  return (
    <div
      className={className}
      data-testid="builder-canvas"
      style={{
        display: layout.type === 'grid' ? 'grid' : 'flex',
        gridTemplateColumns: layout.type === 'grid' ? `repeat(${layout.columns}, 1fr)` : undefined,
        gap: `${layout.gap}px`,
        padding: `${layout.padding}px`,
        maxWidth: layout.maxWidth,
        minHeight: '400px',
        border: '2px dashed #e2e8f0',
      }}
    >
      {components.length === 0 && (
        <div style={{ textAlign: 'center', color: '#94a3b8', padding: '80px 0' }}>
          Drag components here to start building
        </div>
      )}

      {components.map((component) => (
        <div
          key={component.id}
          onClick={() => handleSelect(component.id)}
          style={{
            gridColumn: `span ${component.position.width}`,
            border: selectedId === component.id ? '2px solid #2563eb' : '1px solid #e2e8f0',
            padding: '8px',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          <span>{component.componentId}</span>
        </div>
      ))}
    </div>
  );
};
