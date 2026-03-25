/**
 * @module PreviewPane
 * @description React component that renders a live preview of the app
 * being built. Uses an iframe to isolate the preview from the builder.
 */

import React from 'react';

/**
 * Props for the PreviewPane component
 */
export interface PreviewPaneProps {
  /** URL of the preview server */
  previewUrl: string;
  /** Whether the preview is loading */
  loading?: boolean;
  /** Custom CSS class name */
  className?: string;
}

/**
 * PreviewPane renders a live preview iframe showing the generated app.
 *
 * @example
 * ```tsx
 * <PreviewPane previewUrl="http://localhost:3001" />
 * ```
 */
export const PreviewPane: React.FC<PreviewPaneProps> = ({
  previewUrl,
  loading = false,
  className,
}) => {
  return (
    <div className={className} data-testid="preview-pane">
      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>Loading preview...</div>
      ) : (
        <iframe
          src={previewUrl}
          title="App Preview"
          style={{ width: '100%', height: '100%', border: 'none', minHeight: '500px' }}
          sandbox="allow-scripts allow-forms"
        />
      )}
    </div>
  );
};
