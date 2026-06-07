import React from 'react';

export default function Toolbar({
  previewMode,
  setPreviewMode,
  onClear,
  onImportJSON,
  onExportJSON,
  onExportHTML,
  hideImportExport
}) {
  return (
    <header className="toolbar-header">
      <div className="logo-container">
        <div className="logo-icon">F</div>
        <span className="logo-text">ForgeMail</span>
      </div>

      <div className="toolbar-actions">
        {/* Preview toggles */}
        <div className="toolbar-btn-group">
          <button
            className={`toolbar-toggle-btn ${previewMode === 'desktop' ? 'active' : ''}`}
            onClick={() => setPreviewMode('desktop')}
            title="Desktop Preview"
          >
            🖥️ Desktop
          </button>
          <button
            className={`toolbar-toggle-btn ${previewMode === 'mobile' ? 'active' : ''}`}
            onClick={() => setPreviewMode('mobile')}
            title="Mobile Preview"
          >
            📱 Mobile
          </button>
        </div>

        {/* Action button triggers */}
        {!hideImportExport && (
          <>
            <button className="btn-secondary" onClick={onImportJSON} title="Import JSON Template">
              📥 Import Template
            </button>
            <button className="btn-secondary" onClick={onExportJSON} title="Copy Template configuration JSON">
              📋 Export Schema
            </button>
            <button className="btn-primary" onClick={onExportHTML} title="Generate responsive, send-ready HTML">
              🚀 Export HTML
            </button>
          </>
        )}
        
        {/* Divider */}
        <div style={{ width: '1px', height: '24px', background: 'var(--border-color)', margin: '0 8px' }}></div>
        
        <button className="btn-danger" onClick={onClear} title="Clear all elements on the canvas">
          🗑️ Clear
        </button>
      </div>
    </header>
  );
}
