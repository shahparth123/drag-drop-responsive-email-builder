import React, { useRef } from 'react';

export default function SidebarRight({
  template,
  selectedNode,
  onUpdateRow,
  onUpdateElement,
  onUpdateGlobalSettings,
  collapsed,
  onToggleCollapse
}) {
  const { settings, rows } = template;
  const textareaRef = useRef(null);

  // Find currently selected objects
  let selectedRow = null;
  let selectedElement = null;

  if (selectedNode) {
    if (selectedNode.type === 'row') {
      selectedRow = rows.find(r => r.id === selectedNode.rowId);
    } else if (selectedNode.type === 'element') {
      const row = rows.find(r => r.id === selectedNode.rowId);
      if (row) {
        const col = row.columns[selectedNode.colIndex];
        if (col) {
          selectedElement = col.elements.find(el => el.id === selectedNode.elementId);
        }
      }
    }
  }

  // --- Handlers for Global settings ---
  const handleGlobalChange = (field, value) => {
    onUpdateGlobalSettings({
      ...settings,
      [field]: value
    });
  };

  // --- Handlers for Row Settings ---
  const handleRowStyleChange = (field, value) => {
    if (!selectedRow) return;
    onUpdateRow(selectedRow.id, {
      ...selectedRow,
      style: {
        ...selectedRow.style,
        [field]: value
      }
    });
  };

  const handleRowPaddingChange = (side, value) => {
    if (!selectedRow) return;
    // Padding is usually stored as "top bottom left right" or "top bottom" or we parse it
    // To make it simple, we store row padding as e.g. "20px 10px"
    // Let's split current padding and reconstruct it
    const currentPadding = selectedRow.style?.padding || "0px 0px";
    const parts = currentPadding.split(" ");
    let topBottom = parts[0] || "0px";
    let leftRight = parts[1] || "0px";

    if (side === 'vertical') {
      topBottom = `${value}px`;
    } else if (side === 'horizontal') {
      leftRight = `${value}px`;
    }

    onUpdateRow(selectedRow.id, {
      ...selectedRow,
      style: {
        ...selectedRow.style,
        padding: `${topBottom} ${leftRight}`
      }
    });
  };

  // --- Handlers for Element Settings ---
  const handleElementPropertyChange = (field, value) => {
    if (!selectedElement) return;
    onUpdateElement(
      selectedNode.rowId,
      selectedNode.colIndex,
      selectedElement.id,
      {
        ...selectedElement,
        [field]: value
      }
    );
  };

  const handleElementStyleChange = (field, value) => {
    if (!selectedElement) return;
    onUpdateElement(
      selectedNode.rowId,
      selectedNode.colIndex,
      selectedElement.id,
      {
        ...selectedElement,
        style: {
          ...selectedElement.style,
          [field]: value
        }
      }
    );
  };

  // Helper to insert HTML tags in Text editor
  const insertTextTag = (tagOpen, tagClose = '') => {
    if (!textareaRef.current || !selectedElement) return;
    const txtarea = textareaRef.current;
    const start = txtarea.selectionStart;
    const end = txtarea.selectionEnd;
    const text = txtarea.value;
    const selectedText = text.substring(start, end);
    const replacement = tagOpen + selectedText + tagClose;
    
    const newContent = text.substring(0, start) + replacement + text.substring(end);
    
    handleElementPropertyChange('content', newContent);
    
    // Focus back and set selection
    setTimeout(() => {
      txtarea.focus();
      txtarea.setSelectionRange(start + tagOpen.length, start + tagOpen.length + selectedText.length);
    }, 0);
  };

  // Render Section depending on selection
  return (
    <aside className={`panel panel-right ${collapsed ? 'is-collapsed' : ''}`}>
      <button 
        className="sidebar-toggle-btn sidebar-right-toggle" 
        onClick={onToggleCollapse}
        title={collapsed ? "Expand panel" : "Collapse panel"}
      >
        {collapsed ? '◀' : '▶'}
      </button>
      <div className="panel-header">
        <h3>⚡ Inspector</h3>
      </div>

      <div className="panel-content">
        {/* CASE 1: No selected Node - Show Global Settings */}
        {!selectedNode && (
          <div>
            <div className="inspector-section">
              <div className="inspector-section-title">Global Settings</div>
              
              <div className="form-group">
                <label className="form-label">Font Family</label>
                <select
                  className="input-control"
                  value={settings.fontFamily}
                  onChange={(e) => handleGlobalChange('fontFamily', e.target.value)}
                >
                  <option value="Inter, Arial, sans-serif">Inter (Modern Sans)</option>
                  <option value="'Outfit', sans-serif">Outfit (Premium Rounded)</option>
                  <option value="Georgia, serif">Georgia (Elegant Serif)</option>
                  <option value="'Courier New', Courier, monospace">Courier (Monospace)</option>
                  <option value="Arial, sans-serif">Arial (Standard)</option>
                  <option value="'Times New Roman', Times, serif">Times New Roman</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Body Background (Email Client Outer Background)</label>
                <div className="color-picker-wrapper">
                  <input
                    type="color"
                    className="color-input-preview"
                    value={settings.backgroundColor || '#f4f5f8'}
                    onChange={(e) => handleGlobalChange('backgroundColor', e.target.value)}
                  />
                  <input
                    type="text"
                    className="input-control"
                    value={settings.backgroundColor || '#f4f5f8'}
                    onChange={(e) => handleGlobalChange('backgroundColor', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Canvas Background (Email Container Background)</label>
                <div className="color-picker-wrapper">
                  <input
                    type="color"
                    className="color-input-preview"
                    value={settings.canvasBackground || '#ffffff'}
                    onChange={(e) => handleGlobalChange('canvasBackground', e.target.value)}
                  />
                  <input
                    type="text"
                    className="input-control"
                    value={settings.canvasBackground || '#ffffff'}
                    onChange={(e) => handleGlobalChange('canvasBackground', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Default Text Color</label>
                <div className="color-picker-wrapper">
                  <input
                    type="color"
                    className="color-input-preview"
                    value={settings.textColor || '#1f2937'}
                    onChange={(e) => handleGlobalChange('textColor', e.target.value)}
                  />
                  <input
                    type="text"
                    className="input-control"
                    value={settings.textColor || '#1f2937'}
                    onChange={(e) => handleGlobalChange('textColor', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Content Width (Max 700px)</label>
                <select
                  className="input-control"
                  value={settings.contentWidth || '600px'}
                  onChange={(e) => handleGlobalChange('contentWidth', e.target.value)}
                >
                  <option value="500px">500px (Narrow)</option>
                  <option value="550px">550px</option>
                  <option value="600px">600px (Recommended Standard)</option>
                  <option value="650px">650px</option>
                  <option value="700px">700px (Wide)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Custom CSS</label>
                <textarea
                  className="input-control"
                  style={{ height: '120px', fontFamily: 'monospace', fontSize: '12px' }}
                  placeholder=".custom-class { color: red; }"
                  value={settings.customCSS || ''}
                  onChange={(e) => handleGlobalChange('customCSS', e.target.value)}
                />
              </div>
            </div>
          </div>
        )}

        {/* CASE 2: Row Selected - Show Row configuration */}
        {selectedNode && selectedNode.type === 'row' && selectedRow && (
          <div>
            <div className="inspector-section">
              <div className="inspector-section-title">Row (Section) Properties</div>

              <div className="form-group">
                <label className="form-label">Background Color</label>
                <div className="color-picker-wrapper">
                  <input
                    type="color"
                    className="color-input-preview"
                    value={selectedRow.style?.backgroundColor || '#ffffff'}
                    onChange={(e) => handleRowStyleChange('backgroundColor', e.target.value)}
                  />
                  <input
                    type="text"
                    className="input-control"
                    value={selectedRow.style?.backgroundColor || '#ffffff'}
                    onChange={(e) => handleRowStyleChange('backgroundColor', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Vertical Padding</label>
                <div className="range-input-wrapper">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={parseInt((selectedRow.style?.padding || "0px").split(" ")[0]) || 0}
                    onChange={(e) => handleRowPaddingChange('vertical', e.target.value)}
                  />
                  <span className="range-value">{parseInt((selectedRow.style?.padding || "0px").split(" ")[0]) || 0}px</span>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Horizontal Padding</label>
                <div className="range-input-wrapper">
                  <input
                    type="range"
                    min="0"
                    max="60"
                    value={parseInt((selectedRow.style?.padding || "0px 0px").split(" ")[1]) || 0}
                    onChange={(e) => handleRowPaddingChange('horizontal', e.target.value)}
                  />
                  <span className="range-value">{parseInt((selectedRow.style?.padding || "0px 0px").split(" ")[1]) || 0}px</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CASE 3: Element Selected - Show context-specific parameters */}
        {selectedNode && selectedNode.type === 'element' && selectedElement && (
          <div>
            <div className="inspector-section">
              <div className="inspector-section-title">{selectedElement.type} Element</div>

              {/* COMMON ELEMENT STYLING: Margins */}
              <div className="form-group">
                <label className="form-label">Margin Top</label>
                <div className="range-input-wrapper">
                  <input
                    type="range"
                    min="0"
                    max="80"
                    value={parseInt(selectedElement.style?.marginTop) || 0}
                    onChange={(e) => handleElementStyleChange('marginTop', `${e.target.value}px`)}
                  />
                  <span className="range-value">{parseInt(selectedElement.style?.marginTop) || 0}px</span>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Margin Bottom</label>
                <div className="range-input-wrapper">
                  <input
                    type="range"
                    min="0"
                    max="80"
                    value={parseInt(selectedElement.style?.marginBottom) || 0}
                    onChange={(e) => handleElementStyleChange('marginBottom', `${e.target.value}px`)}
                  />
                  <span className="range-value">{parseInt(selectedElement.style?.marginBottom) || 0}px</span>
                </div>
              </div>
            </div>

            {/* TYPE SPECIFIC EDITORS */}

            {/* TEXT TYPE */}
            {selectedElement.type === 'text' && (
              <div className="inspector-section">
                <div className="inspector-section-title">Text Content & Styling</div>
                
                {/* Rich text helper bar */}
                <div className="rich-text-toolbar">
                  <button className="rich-text-btn" onClick={() => insertTextTag('<strong>', '</strong>')} title="Bold">B</button>
                  <button className="rich-text-btn" style={{ fontStyle: 'italic' }} onClick={() => insertTextTag('<em>', '</em>')} title="Italic">I</button>
                  <button className="rich-text-btn" style={{ textDecoration: 'underline' }} onClick={() => insertTextTag('<u>', '</u>')} title="Underline">U</button>
                  <button className="rich-text-btn" onClick={() => insertTextTag('<a href="https://example.com" style="color: #6366f1; text-decoration: underline;">', '</a>')} title="Insert link">🔗</button>
                  <button className="rich-text-btn" onClick={() => insertTextTag('<h1 style="margin: 0 0 10px 0; font-family: \'Outfit\', sans-serif; font-size: 24px; color: #1e293b;">', '</h1>')} title="Heading 1">H1</button>
                  <button className="rich-text-btn" onClick={() => insertTextTag('<h2 style="margin: 0 0 8px 0; font-family: \'Outfit\', sans-serif; font-size: 18px; color: #1e293b;">', '</h2>')} title="Heading 2">H2</button>
                  <button className="rich-text-btn" onClick={() => insertTextTag('<p style="margin: 0; font-size: 14px; line-height: 1.5;">', '</p>')} title="Paragraph">P</button>
                </div>
                
                <div className="form-group">
                  <textarea
                    ref={textareaRef}
                    className="input-control"
                    value={selectedElement.content}
                    onChange={(e) => handleElementPropertyChange('content', e.target.value)}
                    placeholder="HTML / Plain Text Content"
                    style={{ height: '140px' }}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Font Size</label>
                  <div className="range-input-wrapper">
                    <input
                      type="range"
                      min="11"
                      max="48"
                      value={parseInt(selectedElement.style?.fontSize) || 14}
                      onChange={(e) => handleElementStyleChange('fontSize', `${e.target.value}px`)}
                    />
                    <span className="range-value">{parseInt(selectedElement.style?.fontSize) || 14}px</span>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Text Color</label>
                  <div className="color-picker-wrapper">
                    <input
                      type="color"
                      className="color-input-preview"
                      value={selectedElement.style?.color || '#374151'}
                      onChange={(e) => handleElementStyleChange('color', e.target.value)}
                    />
                    <input
                      type="text"
                      className="input-control"
                      value={selectedElement.style?.color || '#374151'}
                      onChange={(e) => handleElementStyleChange('color', e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Alignment</label>
                  <div className="alignment-grid">
                    {['left', 'center', 'right', 'justify'].map(align => (
                      <button
                        key={align}
                        className={`align-btn ${selectedElement.style?.textAlign === align ? 'active' : ''}`}
                        onClick={() => handleElementStyleChange('textAlign', align)}
                      >
                        {align === 'left' ? '◀' : align === 'center' ? '▲' : align === 'right' ? '▶' : '█'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* BUTTON TYPE */}
            {selectedElement.type === 'button' && (
              <div className="inspector-section">
                <div className="inspector-section-title">Button Details</div>

                <div className="form-group">
                  <label className="form-label">Button Text</label>
                  <input
                    type="text"
                    className="input-control"
                    value={selectedElement.content}
                    onChange={(e) => handleElementPropertyChange('content', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Redirect Link (URL)</label>
                  <input
                    type="text"
                    className="input-control"
                    value={selectedElement.url}
                    onChange={(e) => handleElementPropertyChange('url', e.target.value)}
                    placeholder="https://"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Background Color</label>
                  <div className="color-picker-wrapper">
                    <input
                      type="color"
                      className="color-input-preview"
                      value={selectedElement.style?.backgroundColor || '#4f46e5'}
                      onChange={(e) => handleElementStyleChange('backgroundColor', e.target.value)}
                    />
                    <input
                      type="text"
                      className="input-control"
                      value={selectedElement.style?.backgroundColor || '#4f46e5'}
                      onChange={(e) => handleElementStyleChange('backgroundColor', e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Text Color</label>
                  <div className="color-picker-wrapper">
                    <input
                      type="color"
                      className="color-input-preview"
                      value={selectedElement.style?.textColor || '#ffffff'}
                      onChange={(e) => handleElementStyleChange('textColor', e.target.value)}
                    />
                    <input
                      type="text"
                      className="input-control"
                      value={selectedElement.style?.textColor || '#ffffff'}
                      onChange={(e) => handleElementStyleChange('textColor', e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Border Radius</label>
                  <div className="range-input-wrapper">
                    <input
                      type="range"
                      min="0"
                      max="30"
                      value={parseInt(selectedElement.style?.borderRadius) || 0}
                      onChange={(e) => handleElementStyleChange('borderRadius', `${e.target.value}px`)}
                    />
                    <span className="range-value">{parseInt(selectedElement.style?.borderRadius) || 0}px</span>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Alignment</label>
                  <div className="alignment-grid">
                    {['left', 'center', 'right'].map(align => (
                      <button
                        key={align}
                        className={`align-btn ${selectedElement.style?.alignment === align ? 'active' : ''}`}
                        onClick={() => handleElementStyleChange('alignment', align)}
                      >
                        {align === 'left' ? '◀ Left' : align === 'center' ? '▲ Center' : '▶ Right'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* IMAGE TYPE */}
            {selectedElement.type === 'image' && (
              <div className="inspector-section">
                <div className="inspector-section-title">Image Details</div>

                <div className="form-group">
                  <label className="form-label">Source Image URL</label>
                  <input
                    type="text"
                    className="input-control"
                    value={selectedElement.url}
                    onChange={(e) => handleElementPropertyChange('url', e.target.value)}
                    placeholder="https://example.com/image.png"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Link when Clicked (URL)</label>
                  <input
                    type="text"
                    className="input-control"
                    value={selectedElement.link}
                    onChange={(e) => handleElementPropertyChange('link', e.target.value)}
                    placeholder="https://"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Alt text (Accessibility)</label>
                  <input
                    type="text"
                    className="input-control"
                    value={selectedElement.alt}
                    onChange={(e) => handleElementPropertyChange('alt', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Display Width</label>
                  <select
                    className="input-control"
                    value={selectedElement.style?.width || '100%'}
                    onChange={(e) => handleElementStyleChange('width', e.target.value)}
                  >
                    <option value="50px">50px (Icon)</option>
                    <option value="100px">100px (Logo)</option>
                    <option value="150px">150px</option>
                    <option value="200px">200px</option>
                    <option value="300px">300px (Half width)</option>
                    <option value="100%">100% (Responsive Full)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Alignment</label>
                  <div className="alignment-grid">
                    {['left', 'center', 'right'].map(align => (
                      <button
                        key={align}
                        className={`align-btn ${selectedElement.style?.alignment === align ? 'active' : ''}`}
                        onClick={() => handleElementStyleChange('alignment', align)}
                      >
                        {align === 'left' ? '◀ Left' : align === 'center' ? '▲ Center' : '▶ Right'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* DIVIDER TYPE */}
            {selectedElement.type === 'divider' && (
              <div className="inspector-section">
                <div className="inspector-section-title">Divider Properties</div>

                <div className="form-group">
                  <label className="form-label">Line Color</label>
                  <div className="color-picker-wrapper">
                    <input
                      type="color"
                      className="color-input-preview"
                      value={selectedElement.style?.color || '#e2e8f0'}
                      onChange={(e) => handleElementStyleChange('color', e.target.value)}
                    />
                    <input
                      type="text"
                      className="input-control"
                      value={selectedElement.style?.color || '#e2e8f0'}
                      onChange={(e) => handleElementStyleChange('color', e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Line Style</label>
                  <select
                    className="input-control"
                    value={selectedElement.style?.style || 'solid'}
                    onChange={(e) => handleElementStyleChange('style', e.target.value)}
                  >
                    <option value="solid">Solid (━━━━)</option>
                    <option value="dashed">Dashed (- - - -)</option>
                    <option value="dotted">Dotted (• • • •)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Thickness</label>
                  <div className="range-input-wrapper">
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={parseInt(selectedElement.style?.thickness) || 1}
                      onChange={(e) => handleElementStyleChange('thickness', `${e.target.value}px`)}
                    />
                    <span className="range-value">{parseInt(selectedElement.style?.thickness) || 1}px</span>
                  </div>
                </div>
              </div>
            )}

            {/* SPACER TYPE */}
            {selectedElement.type === 'spacer' && (
              <div className="inspector-section">
                <div className="inspector-section-title">Spacer Properties</div>

                <div className="form-group">
                  <label className="form-label">Height (Vertical Gap)</label>
                  <div className="range-input-wrapper">
                    <input
                      type="range"
                      min="10"
                      max="150"
                      value={parseInt(selectedElement.style?.height) || 20}
                      onChange={(e) => handleElementStyleChange('height', `${e.target.value}px`)}
                    />
                    <span className="range-value">{parseInt(selectedElement.style?.height) || 20}px</span>
                  </div>
                </div>
              </div>
            )}

            {/* SOCIAL TYPE */}
            {selectedElement.type === 'social' && (
              <div className="inspector-section">
                <div className="inspector-section-title">Social Icon Settings</div>

                <div className="form-group">
                  <label className="form-label">Alignment</label>
                  <div className="alignment-grid">
                    {['left', 'center', 'right'].map(align => (
                      <button
                        key={align}
                        className={`align-btn ${selectedElement.style?.alignment === align ? 'active' : ''}`}
                        onClick={() => handleElementStyleChange('alignment', align)}
                      >
                        {align === 'left' ? '◀' : align === 'center' ? '▲' : '▶'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="inspector-section-title" style={{ marginTop: '16px', fontSize: '11px' }}>Platform URLs</div>
                {(selectedElement.platforms || []).map((p, idx) => (
                  <div className="form-group" key={idx}>
                    <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '14px' }}>{p.icon}</span> {p.name}
                    </label>
                    <input
                      type="text"
                      className="input-control"
                      value={p.url}
                      onChange={(e) => {
                        const newPlatforms = [...selectedElement.platforms];
                        newPlatforms[idx] = { ...p, url: e.target.value };
                        handleElementPropertyChange('platforms', newPlatforms);
                      }}
                      placeholder="https://facebook.com/..."
                    />
                  </div>
                ))}
              </div>
            )}

            {/* HTML SNIPPET TYPE */}
            {selectedElement.type === 'htmlSnippet' && (
              <div className="inspector-section">
                <div className="inspector-section-title">Custom HTML Snippet</div>
                <div className="form-group">
                  <label className="form-label">HTML Code</label>
                  <textarea
                    className="input-control"
                    style={{ height: '220px', fontFamily: 'monospace', fontSize: '12px' }}
                    placeholder="<div>&#10;  <p>Write your custom HTML here</p>&#10;</div>"
                    value={selectedElement.content || ''}
                    onChange={(e) => handleElementPropertyChange('content', e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
