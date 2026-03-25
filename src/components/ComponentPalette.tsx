/**
 * @module ComponentPalette
 * @description React component for the component picker sidebar
 * in the builder interface. Displays available components grouped by category.
 */

import React, { useState } from 'react';
import type { ComponentDefinition, ComponentCategory } from '../types';

/**
 * Props for the ComponentPalette component
 */
export interface ComponentPaletteProps {
  /** Grouped components by category */
  groups: Array<{ category: ComponentCategory; label: string; components: ComponentDefinition[] }>;
  /** Callback when a component is dragged from the palette */
  onDragStart?: (componentId: string) => void;
  /** Search callback */
  onSearch?: (query: string) => void;
  /** Custom CSS class name */
  className?: string;
}

/**
 * ComponentPalette displays available components in a categorized sidebar.
 *
 * @example
 * ```tsx
 * <ComponentPalette
 *   groups={paletteGroups}
 *   onDragStart={(id) => handleDragStart(id)}
 * />
 * ```
 */
export const ComponentPalette: React.FC<ComponentPaletteProps> = ({
  groups,
  onDragStart,
  onSearch,
  className,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className={className} data-testid="component-palette">
      <input
        type="search"
        placeholder="Search components..."
        value={searchQuery}
        onChange={(e) => {
          setSearchQuery(e.target.value);
          onSearch?.(e.target.value);
        }}
      />

      {groups.map((group) => (
        <div key={group.category}>
          <h3>{group.label}</h3>
          {group.components.map((component) => (
            <div
              key={component.id}
              draggable
              onDragStart={() => onDragStart?.(component.id)}
              style={{ padding: '8px', cursor: 'grab', border: '1px solid #e2e8f0', borderRadius: '4px', marginBottom: '4px' }}
            >
              <strong>{component.name}</strong>
              <p style={{ fontSize: '12px', color: '#64748b' }}>{component.description}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
