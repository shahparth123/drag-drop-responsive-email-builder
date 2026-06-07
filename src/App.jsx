import React, { useState, useEffect } from 'react';
import Toolbar from './components/Toolbar';
import SidebarLeft from './components/SidebarLeft';
import Canvas from './components/Canvas';
import SidebarRight from './components/SidebarRight';
import { INITIAL_TEMPLATES, DEFAULT_SETTINGS } from './utils/initialTemplates';
import { generateResponsiveHTML } from './utils/htmlGenerator';

export default function App() {
  // Core template builder states
  const [template, setTemplate] = useState(INITIAL_TEMPLATES.welcome);
  const [selectedNode, setSelectedNode] = useState(null); // { type: 'row'|'element', rowId, colIndex, elementId }
  const [previewMode, setPreviewMode] = useState('desktop'); // 'desktop' | 'mobile'

  // Undo/Redo State History
  const [historyStack, setHistoryStack] = useState([INITIAL_TEMPLATES.welcome]);
  const [historyIndex, setHistoryIndex] = useState(0);

  // Sidebar collapse state
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);
  const hideImportExport = new URLSearchParams(window.location.search).get('hideImportExport') === '1' || (window.parent && window.parent !== window);

  // Modals & Notifications
  const [modal, setModal] = useState(null); // { type: 'html' | 'json' | 'import', code: '' }
  const [toast, setToast] = useState(null); // { message: '', type: '' }
  const [importJsonText, setImportJsonText] = useState('');

  // Handle template updates & history
  const updateTemplate = (newTemplate, skipHistory = false) => {
    setTemplate(newTemplate);

    // Notify parent if embedded (e.g. Angular wrapper)
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({
        type: 'TEMPLATE_CHANGED',
        template: newTemplate
      }, '*');
    }

    if (!skipHistory) {
      const nextStack = historyStack.slice(0, historyIndex + 1);
      nextStack.push(newTemplate);
      setHistoryStack(nextStack);
      setHistoryIndex(nextStack.length - 1);
    }
  };

  // Undo / Redo handlers
  const handleUndo = () => {
    if (historyIndex > 0) {
      const prevIndex = historyIndex - 1;
      setHistoryIndex(prevIndex);
      setTemplate(historyStack[prevIndex]);
      setSelectedNode(null);
      showToast('Undo action applied');
    }
  };

  const handleRedo = () => {
    if (historyIndex < historyStack.length - 1) {
      const nextIndex = historyIndex + 1;
      setHistoryIndex(nextIndex);
      setTemplate(historyStack[nextIndex]);
      setSelectedNode(null);
      showToast('Redo action applied');
    }
  };

  // Keyboard Shortcuts for Undo/Redo
  useEffect(() => {
    const handleKeyDown = (e) => {
      const isCmdOrCtrl = e.metaKey || e.ctrlKey;
      if (isCmdOrCtrl && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      } else if (isCmdOrCtrl && e.key === 'y') {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [historyIndex, historyStack]);

  // Listener for PostMessage APIs (Embedding support)
  useEffect(() => {
    const handleMessageEvent = (e) => {
      if (!e.data) return;

      // 1. Angular sends custom template to load
      if (e.data.type === 'LOAD_TEMPLATE') {
        const payload = e.data.template;
        if (payload && payload.rows && payload.settings) {
          updateTemplate(payload);
          showToast('Template synchronized from parent application');
        }
      }

      // 2. Angular requests outputs
      if (e.data.type === 'GET_TEMPLATE') {
        const exportedHTML = generateResponsiveHTML(template);
        window.parent.postMessage({
          type: 'TEMPLATE_OUTPUT',
          template: template,
          html: exportedHTML
        }, '*');
      }
    };

    window.addEventListener('message', handleMessageEvent);
    return () => window.removeEventListener('message', handleMessageEvent);
  }, [template]);

  // Toast notifier helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2500);
  };

  // Node modifications callbacks
  const handleUpdateRow = (rowId, updatedRow) => {
    const updatedRows = template.rows.map(r => r.id === rowId ? updatedRow : r);
    updateTemplate({ ...template, rows: updatedRows });
  };

  const handleUpdateElement = (rowId, colIndex, elementId, updatedElement) => {
    const updatedRows = template.rows.map(row => {
      if (row.id === rowId) {
        const updatedCols = [...row.columns];
        updatedCols[colIndex] = {
          ...updatedCols[colIndex],
          elements: updatedCols[colIndex].elements.map(el => el.id === elementId ? updatedElement : el)
        };
        return { ...row, columns: updatedCols };
      }
      return row;
    });
    updateTemplate({ ...template, rows: updatedRows });
  };

  const handleUpdateGlobalSettings = (newSettings) => {
    updateTemplate({ ...template, settings: newSettings });
  };

  // File import helper
  const handleJsonFileImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed.rows && parsed.settings) {
          updateTemplate(parsed);
          showToast('Template imported successfully!');
          setModal(null);
        } else {
          showToast('Invalid template format. Must contain rows and settings.', 'error');
        }
      } catch (err) {
        showToast('Failed to parse JSON file.', 'error');
      }
    };
    reader.readAsText(file);
  };

  // Textarea JSON import apply
  const handleTextJsonApply = () => {
    try {
      const parsed = JSON.parse(importJsonText);
      if (parsed.rows && parsed.settings) {
        updateTemplate(parsed);
        showToast('Template imported successfully!');
        setModal(null);
        setImportJsonText('');
      } else {
        showToast('Invalid template schema format.', 'error');
      }
    } catch (err) {
      showToast('Parsing error. Please check JSON syntax.', 'error');
    }
  };

  // Load predefined template
  const handleSelectPredefinedTemplate = (key) => {
    const confirmOverwrite = window.confirm("Are you sure? This will replace your current email design.");
    if (confirmOverwrite) {
      const selected = INITIAL_TEMPLATES[key];
      updateTemplate(selected);
      setSelectedNode(null);
      showToast(`Loaded "${selected.name}" template`);
    }
  };

  // Clear canvas
  const handleClearCanvas = () => {
    const confirmClear = window.confirm("Are you sure you want to clear your template and start fresh?");
    if (confirmClear) {
      updateTemplate({
        settings: { ...DEFAULT_SETTINGS },
        rows: []
      });
      setSelectedNode(null);
      showToast('Canvas cleared', 'info');
    }
  };

  // Clipboard Copier
  const handleCopyClipboard = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => showToast('Copied to clipboard!'))
      .catch(() => showToast('Failed to copy', 'error'));
  };

  // Downloader
  const handleDownloadFile = (filename, content, type) => {
    const element = document.createElement("a");
    const file = new Blob([content], { type: type });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    showToast(`${filename} download started`);
  };

  return (
    <div className="app-container">
      {/* Top Header & Actions Bar */}
      <Toolbar
        previewMode={previewMode}
        setPreviewMode={setPreviewMode}
        onClear={handleClearCanvas}
        onImportJSON={() => setModal({ type: 'import' })}
        onExportJSON={() => setModal({ type: 'json', code: JSON.stringify(template, null, 2) })}
        onExportHTML={() => setModal({ type: 'html', code: generateResponsiveHTML(template) })}
        hideImportExport={hideImportExport}
      />

      {/* Main Workspace Layout */}
      <div className={`workspace-grid ${leftCollapsed ? 'left-collapsed' : ''} ${rightCollapsed ? 'right-collapsed' : ''}`}>
        {/* Left Side: Drag Blocks & Base Templates */}
        <SidebarLeft
          onSelectTemplate={handleSelectPredefinedTemplate}
          collapsed={leftCollapsed}
          onToggleCollapse={() => setLeftCollapsed(c => !c)}
        />

        {/* Center: Interactive visual canvas */}
        <Canvas
          template={template}
          selectedNode={selectedNode}
          setSelectedNode={setSelectedNode}
          onUpdateTemplate={updateTemplate}
          previewMode={previewMode}
        />

        {/* Right Side: Property Inspector */}
        <SidebarRight
          template={template}
          selectedNode={selectedNode}
          onUpdateRow={handleUpdateRow}
          onUpdateElement={handleUpdateElement}
          onUpdateGlobalSettings={handleUpdateGlobalSettings}
          collapsed={rightCollapsed}
          onToggleCollapse={() => setRightCollapsed(c => !c)}
        />
      </div>

      {/* History buttons float */}
      <div style={{ position: 'fixed', bottom: '24px', left: leftCollapsed ? '24px' : '304px', display: 'flex', gap: '8px', zIndex: 10, transition: 'left 0.3s ease' }}>
        <button
          className="btn-secondary"
          onClick={handleUndo}
          disabled={historyIndex <= 0}
          style={{ opacity: historyIndex <= 0 ? 0.5 : 1, padding: '8px 12px', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          title="Undo (Cmd+Z / Ctrl+Z)"
        >
          ↩️
        </button>
        <button
          className="btn-secondary"
          onClick={handleRedo}
          disabled={historyIndex >= historyStack.length - 1}
          style={{ opacity: historyIndex >= historyStack.length - 1 ? 0.5 : 1, padding: '8px 12px', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          title="Redo (Cmd+Shift+Z / Ctrl+Y)"
        >
          ↪️
        </button>
      </div>

      {/* Popups & Dialogs Modals */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                {modal.type === 'html' && '🚀 Export Responsive HTML'}
                {modal.type === 'json' && '📋 Export Template Schema JSON'}
                {modal.type === 'import' && '📥 Import Template JSON'}
              </h3>
              <button className="modal-close-btn" onClick={() => setModal(null)}>×</button>
            </div>

            <div className="modal-body">
              {modal.type === 'html' && (
                <>
                  <p className="modal-body-desc">
                    Here is your responsive, inline-styled email-safe HTML code. You can copy it directly or download it as an HTML file ready to send.
                  </p>
                  <div className="code-viewer-container">
                    <div className="code-viewer-header">
                      <span className="code-viewer-lang">HTML Output</span>
                      <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: '11px' }} onClick={() => handleCopyClipboard(modal.code)}>
                        📋 Copy Code
                      </button>
                    </div>
                    <textarea className="code-viewer-area" readOnly value={modal.code} />
                  </div>
                </>
              )}

              {modal.type === 'json' && (
                <>
                  <p className="modal-body-desc">
                    This JSON representation defines your email structure and styles. You can store this in your application database and load it later to resume editing.
                  </p>
                  <div className="code-viewer-container">
                    <div className="code-viewer-header">
                      <span className="code-viewer-lang">JSON SCHEMA</span>
                      <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: '11px' }} onClick={() => handleCopyClipboard(modal.code)}>
                        📋 Copy Schema
                      </button>
                    </div>
                    <textarea className="code-viewer-area" readOnly value={modal.code} />
                  </div>
                </>
              )}

              {modal.type === 'import' && (
                <>
                  <p className="modal-body-desc">
                    Paste the template configuration JSON schema here, or select a saved `.json` file from your device.
                  </p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div className="form-group">
                      <label className="form-label">Upload Template File</label>
                      <input
                        type="file"
                        accept=".json"
                        onChange={handleJsonFileImport}
                        className="input-control"
                        style={{ padding: '6px' }}
                      />
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <hr style={{ flex: 1, border: 'none', borderTop: '1px solid var(--border-color)' }} />
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>OR PASTE TEXT</span>
                      <hr style={{ flex: 1, border: 'none', borderTop: '1px solid var(--border-color)' }} />
                    </div>

                    <div className="form-group">
                      <textarea
                        className="input-control"
                        placeholder='{"settings": {...}, "rows": [...]}'
                        value={importJsonText}
                        onChange={(e) => setImportJsonText(e.target.value)}
                        style={{ height: '180px', fontFamily: 'monospace', fontSize: '12px' }}
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setModal(null)}>
                Close
              </button>
              {modal.type === 'html' && (
                <button className="btn-primary" onClick={() => handleDownloadFile('email-template.html', modal.code, 'text/html')}>
                  📥 Download HTML File
                </button>
              )}
              {modal.type === 'json' && (
                <button className="btn-primary" onClick={() => handleDownloadFile('email-template.json', modal.code, 'application/json')}>
                  📥 Download JSON File
                </button>
              )}
              {modal.type === 'import' && (
                <button className="btn-primary" onClick={handleTextJsonApply} disabled={!importJsonText.trim()}>
                  ✔️ Apply Schema
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating Notifications */}
      {toast && (
        <div className="toast-notification">
          <span>{toast.type === 'error' ? '❌' : toast.type === 'info' ? 'ℹ️' : '✅'}</span>
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
