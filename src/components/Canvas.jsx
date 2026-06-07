import React, { useState } from 'react';

export default function Canvas({
  template,
  selectedNode,
  setSelectedNode,
  onUpdateTemplate,
  previewMode
}) {
  const { settings, rows } = template;
  const [activeRowDropIndex, setActiveRowDropIndex] = useState(null); // index where row can be dropped
  const [activeColDrop, setActiveColDrop] = useState(null); // { rowId, colIndex }

  // Drag and Drop handlers for Rows (Layouts)
  const handleRowDragOver = (e, index) => {
    e.preventDefault();
    const dragKind = e.dataTransfer.types.includes('drag-kind') 
      ? e.dataTransfer.types.includes('drag-kind') // Wait, in dragOver we can't always read dataTransfer payload in chrome/safari, but we can read types
      : true;
    
    // We only allow row drops if a layout is being dragged
    setActiveRowDropIndex(index);
  };

  const handleRowDrop = (e, dropIndex) => {
    e.preventDefault();
    setActiveRowDropIndex(null);
    const dragKind = e.dataTransfer.getData('drag-kind');
    const dragPayload = JSON.parse(e.dataTransfer.getData('drag-payload') || '{}');

    if (dragKind === 'layout') {
      // Create new row
      const newRow = {
        id: `row-${Date.now()}`,
        style: {
          padding: '20px 10px',
          backgroundColor: '#ffffff',
        },
        columns: Array.from({ length: dragPayload.columnsCount }).map((_, i) => ({
          width: dragPayload.widths[i],
          elements: []
        }))
      };

      const updatedRows = [...rows];
      updatedRows.splice(dropIndex, 0, newRow);
      
      onUpdateTemplate({
        ...template,
        rows: updatedRows
      });

      // Automatically select the new row
      setSelectedNode({ type: 'row', rowId: newRow.id });
    }
  };

  // Drag and Drop handlers for Columns (Content Elements)
  const handleColDragOver = (e, rowId, colIndex) => {
    e.preventDefault();
    setActiveColDrop({ rowId, colIndex });
  };

  const handleColDrop = (e, rowId, colIndex) => {
    e.preventDefault();
    setActiveColDrop(null);
    const dragKind = e.dataTransfer.getData('drag-kind');
    const dragPayload = JSON.parse(e.dataTransfer.getData('drag-payload') || '{}');

    if (dragKind === 'content') {
      // Create new content element based on type
      let defaultStyle = { marginTop: '10px', marginBottom: '10px' };
      let elementContent = '';
      let elementUrl = '';
      let extraData = {};

      switch (dragPayload.type) {
        case 'text':
          elementContent = '<p style="margin: 0; font-size: 14px; line-height: 1.5; color: #374151;">Start editing this text...</p>';
          defaultStyle = { color: '#374151', fontSize: '14px', textAlign: 'left', padding: '10px' };
          break;
        case 'button':
          elementContent = 'Click Me';
          elementUrl = 'https://example.com';
          defaultStyle = {
            backgroundColor: '#4f46e5',
            textColor: '#ffffff',
            borderRadius: '6px',
            padding: '10px 22px',
            fontSize: '14px',
            fontWeight: '600',
            alignment: 'center',
            marginTop: '10px',
            marginBottom: '10px',
            border: 'none'
          };
          break;
        case 'image':
          elementUrl = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80';
          defaultStyle = {
            width: '100%',
            alignment: 'center',
            marginTop: '10px',
            marginBottom: '10px'
          };
          extraData = { alt: 'Placeholder Image', link: '' };
          break;
        case 'divider':
          defaultStyle = {
            color: '#e2e8f0',
            thickness: '1px',
            style: 'solid',
            marginTop: '15px',
            marginBottom: '15px'
          };
          break;
        case 'spacer':
          defaultStyle = {
            height: '30px'
          };
          break;
        case 'social':
          elementUrl = '';
          defaultStyle = {
            alignment: 'center',
            marginBottom: '10px'
          };
          extraData = {
            platforms: [
              { name: "Facebook", url: "https://facebook.com", icon: "🌐" },
              { name: "Twitter", url: "https://twitter.com", icon: "🐦" },
              { name: "Instagram", url: "https://instagram.com", icon: "📸" }
            ]
          };
          break;
        case 'htmlSnippet':
          elementContent = '<div style="padding: 10px; text-align: center; background-color: rgba(99, 102, 241, 0.05); color: #6366f1; border: 1px dashed #6366f1; border-radius: 4px; font-family: monospace; font-size: 11px;">💻 Custom HTML Block (Click to edit in Inspector)</div>';
          defaultStyle = {
            marginTop: '10px',
            marginBottom: '10px'
          };
          break;
        default:
          return;
      }

      const newElement = {
        id: `elem-${Date.now()}`,
        type: dragPayload.type,
        content: elementContent,
        url: elementUrl,
        style: defaultStyle,
        ...extraData
      };

      const updatedRows = rows.map(row => {
        if (row.id === rowId) {
          const updatedCols = [...row.columns];
          updatedCols[colIndex] = {
            ...updatedCols[colIndex],
            elements: [...updatedCols[colIndex].elements, newElement]
          };
          return { ...row, columns: updatedCols };
        }
        return row;
      });

      onUpdateTemplate({
        ...template,
        rows: updatedRows
      });

      // Select newly created element
      setSelectedNode({
        type: 'element',
        rowId,
        colIndex,
        elementId: newElement.id
      });
    }
  };

  // Row Manipulation actions (Delete, Duplicate, Reorder)
  const handleDeleteRow = (e, rowId) => {
    e.stopPropagation();
    const updatedRows = rows.filter(r => r.id !== rowId);
    onUpdateTemplate({ ...template, rows: updatedRows });
    setSelectedNode(null);
  };

  const handleDuplicateRow = (e, rowId) => {
    e.stopPropagation();
    const rowIndex = rows.findIndex(r => r.id === rowId);
    if (rowIndex === -1) return;

    const rowToClone = rows[rowIndex];
    // Create new IDs for row and elements to avoid duplicates
    const clonedRow = {
      ...rowToClone,
      id: `row-dup-${Date.now()}`,
      columns: rowToClone.columns.map(col => ({
        ...col,
        elements: col.elements.map(el => ({
          ...el,
          id: `elem-dup-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`
        }))
      }))
    };

    const updatedRows = [...rows];
    updatedRows.splice(rowIndex + 1, 0, clonedRow);
    onUpdateTemplate({ ...template, rows: updatedRows });
    setSelectedNode({ type: 'row', rowId: clonedRow.id });
  };

  const handleMoveRow = (e, rowId, direction) => {
    e.stopPropagation();
    const index = rows.findIndex(r => r.id === rowId);
    if (index === -1) return;

    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= rows.length) return;

    const updatedRows = [...rows];
    const temp = updatedRows[index];
    updatedRows[index] = updatedRows[newIndex];
    updatedRows[newIndex] = temp;

    onUpdateTemplate({ ...template, rows: updatedRows });
  };

  // Element Manipulation actions (Delete, Duplicate, Reorder)
  const handleDeleteElement = (e, rowId, colIndex, elementId) => {
    e.stopPropagation();
    const updatedRows = rows.map(row => {
      if (row.id === rowId) {
        return {
          ...row,
          columns: row.columns.map((col, cIdx) => {
            if (cIdx === colIndex) {
              return {
                ...col,
                elements: col.elements.filter(el => el.id !== elementId)
              };
            }
            return col;
          })
        };
      }
      return row;
    });

    onUpdateTemplate({ ...template, rows: updatedRows });
    setSelectedNode(null);
  };

  const handleDuplicateElement = (e, rowId, colIndex, elementId) => {
    e.stopPropagation();
    let clonedElementId = '';
    const updatedRows = rows.map(row => {
      if (row.id === rowId) {
        return {
          ...row,
          columns: row.columns.map((col, cIdx) => {
            if (cIdx === colIndex) {
              const elemIndex = col.elements.findIndex(el => el.id === elementId);
              if (elemIndex === -1) return col;

              const elemToClone = col.elements[elemIndex];
              clonedElementId = `elem-dup-${Date.now()}`;
              const clonedElem = {
                ...elemToClone,
                id: clonedElementId
              };

              const updatedElems = [...col.elements];
              updatedElems.splice(elemIndex + 1, 0, clonedElem);

              return { ...col, elements: updatedElems };
            }
            return col;
          })
        };
      }
      return row;
    });

    onUpdateTemplate({ ...template, rows: updatedRows });
    if (clonedElementId) {
      setSelectedNode({ type: 'element', rowId, colIndex, elementId: clonedElementId });
    }
  };

  const handleMoveElement = (e, rowId, colIndex, elementId, direction) => {
    e.stopPropagation();
    const updatedRows = rows.map(row => {
      if (row.id === rowId) {
        return {
          ...row,
          columns: row.columns.map((col, cIdx) => {
            if (cIdx === colIndex) {
              const elemIndex = col.elements.findIndex(el => el.id === elementId);
              if (elemIndex === -1) return col;

              const targetIndex = direction === 'up' ? elemIndex - 1 : elemIndex + 1;
              if (targetIndex < 0 || targetIndex >= col.elements.length) return col;

              const updatedElems = [...col.elements];
              const temp = updatedElems[elemIndex];
              updatedElems[elemIndex] = updatedElems[targetIndex];
              updatedElems[targetIndex] = temp;

              return { ...col, elements: updatedElems };
            }
            return col;
          })
        };
      }
      return row;
    });

    onUpdateTemplate({ ...template, rows: updatedRows });
  };

  // Convert CamelCase style settings to standard CSS
  const getInlineStyles = (styleObj) => {
    if (!styleObj) return {};
    const styles = {};
    Object.entries(styleObj).forEach(([key, val]) => {
      // Map React style options to valid CSS values
      if (key === 'textColor') {
        styles.color = val;
      } else {
        styles[key] = val;
      }
    });
    return styles;
  };

  // Renderer helper for content elements inside Canvas
  const renderElement = (elem, rowId, colIndex) => {
    const isSelected = selectedNode && selectedNode.type === 'element' && selectedNode.elementId === elem.id;
    const elemStyle = getInlineStyles(elem.style);

    let innerContent = null;

    switch (elem.type) {
      case 'text':
        innerContent = (
          <div 
            dangerouslySetInnerHTML={{ __html: elem.content }} 
            style={{ minHeight: '20px', outline: 'none' }}
          />
        );
        break;
      case 'button':
        const alignment = elem.style?.alignment || 'center';
        innerContent = (
          <div style={{ display: 'flex', justifyContent: alignment === 'left' ? 'flex-start' : alignment === 'right' ? 'flex-end' : 'center', width: '100%' }}>
            <span
              style={{
                display: 'inline-block',
                backgroundColor: elem.style?.backgroundColor || '#4f46e5',
                color: elem.style?.textColor || elem.style?.color || '#ffffff',
                borderRadius: elem.style?.borderRadius || '4px',
                padding: elem.style?.padding || '10px 22px',
                fontSize: elem.style?.fontSize || '14px',
                fontWeight: elem.style?.fontWeight || '600',
                border: elem.style?.border || 'none',
                textAlign: 'center',
                textDecoration: 'none',
                cursor: 'pointer'
              }}
            >
              {elem.content}
            </span>
          </div>
        );
        break;
      case 'image':
        const imgAlign = elem.style?.alignment || 'center';
        innerContent = (
          <div style={{ display: 'flex', justifyContent: imgAlign === 'left' ? 'flex-start' : imgAlign === 'right' ? 'flex-end' : 'center', width: '100%' }}>
            <img
              src={elem.url || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150'}
              alt={elem.alt || 'Placeholder'}
              style={{
                maxWidth: '100%',
                width: elem.style?.width || '100%',
                height: 'auto',
                display: 'block'
              }}
            />
          </div>
        );
        break;
      case 'divider':
        innerContent = (
          <hr
            style={{
              border: 0,
              borderTop: `${elem.style?.thickness || '1px'} ${elem.style?.style || 'solid'} ${elem.style?.color || '#e2e8f0'}`,
              margin: 0,
              width: '100%'
            }}
          />
        );
        break;
      case 'spacer':
        innerContent = (
          <div style={{ height: elem.style?.height || '20px', width: '100%', background: 'transparent' }} />
        );
        break;
      case 'social':
        const socAlign = elem.style?.alignment || 'center';
        innerContent = (
          <div style={{ display: 'flex', justifyContent: socAlign === 'left' ? 'flex-start' : socAlign === 'right' ? 'flex-end' : 'center', gap: '16px', width: '100%' }}>
            {(elem.platforms || []).map((p, i) => (
              <span key={i} style={{ fontSize: '20px', cursor: 'pointer' }} title={p.name}>
                {p.icon}
              </span>
            ))}
          </div>
        );
        break;
      case 'htmlSnippet':
        innerContent = (
          <div 
            dangerouslySetInnerHTML={{ __html: elem.content || '<div style="padding: 10px; text-align: center; color: #94a3b8; font-style: italic;">Empty HTML Snippet</div>' }} 
            style={{ minHeight: '20px', outline: 'none' }}
          />
        );
        break;
      default:
        innerContent = <div>Unknown element type</div>;
    }

    return (
      <div
        key={elem.id}
        className={`canvas-element ${isSelected ? 'selected' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          setSelectedNode({
            type: 'element',
            rowId,
            colIndex,
            elementId: elem.id
          });
        }}
        style={{
          marginTop: elem.style?.marginTop || '0px',
          marginBottom: elem.style?.marginBottom || '0px',
          padding: elem.style?.padding || '0px'
        }}
      >
        {isSelected && (
          <div className="element-actions-overlay">
            <button className="element-action-btn" onClick={(e) => handleMoveElement(e, rowId, colIndex, elem.id, 'up')} title="Move element up">▲</button>
            <button className="element-action-btn" onClick={(e) => handleMoveElement(e, rowId, colIndex, elem.id, 'down')} title="Move element down">▼</button>
            <button className="element-action-btn" onClick={(e) => handleDuplicateElement(e, rowId, colIndex, elem.id)} title="Duplicate element">📋</button>
            <button className="element-action-btn" onClick={(e) => handleDeleteElement(e, rowId, colIndex, elem.id)} title="Delete element">🗑️</button>
          </div>
        )}
        {innerContent}
      </div>
    );
  };

  const canvasWidth = previewMode === 'mobile' ? '380px' : settings.contentWidth || '600px';

  return (
    <div className={`canvas-container preview-${previewMode}`} onClick={() => setSelectedNode(null)}>
      <div className="canvas-width-indicator">
        Canvas Width: {canvasWidth}
      </div>

      <div
        className="email-canvas-frame"
        style={{
          width: '100%',
          maxWidth: canvasWidth,
          backgroundColor: settings.canvasBackground || '#ffffff',
          fontFamily: settings.fontFamily || 'Inter, sans-serif'
        }}
      >
        {/* Dynamic drop area at the top of the canvas */}
        <div
          className={`canvas-drop-zone ${activeRowDropIndex === 0 ? 'active' : ''}`}
          onDragOver={(e) => handleRowDragOver(e, 0)}
          onDragLeave={() => setActiveRowDropIndex(null)}
          onDrop={(e) => handleRowDrop(e, 0)}
        />

        {rows.length === 0 ? (
          <div className="canvas-empty">
            <div className="canvas-empty-icon">🏗️</div>
            <div className="canvas-empty-text">Your email canvas is empty</div>
            <div className="canvas-empty-sub">
              Drag a "Layout Structure" from the left panel and drop it here to get started, or select a base template.
            </div>
          </div>
        ) : (
          rows.map((row, rowIndex) => {
            const isRowSelected = selectedNode && selectedNode.type === 'row' && selectedNode.rowId === row.id;

            return (
              <React.Fragment key={row.id}>
                <div
                  className={`canvas-row ${isRowSelected ? 'selected' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedNode({ type: 'row', rowId: row.id });
                  }}
                  style={{
                    backgroundColor: row.style?.backgroundColor || 'transparent',
                    padding: row.style?.padding || '0px'
                  }}
                >
                  {isRowSelected && (
                    <div className="row-actions-overlay">
                      <button className="row-action-btn" onClick={(e) => handleMoveRow(e, row.id, 'up')} title="Move section up">▲</button>
                      <button className="row-action-btn" onClick={(e) => handleMoveRow(e, row.id, 'down')} title="Move section down">▼</button>
                      <button className="row-action-btn" onClick={(e) => handleDuplicateRow(e, row.id)} title="Duplicate section">📋</button>
                      <button className="row-action-btn" onClick={(e) => handleDeleteRow(e, row.id)} title="Delete section">🗑️</button>
                    </div>
                  )}

                  <div className="row-columns-wrapper">
                    {row.columns.map((col, colIndex) => {
                      const isColActiveDrop = activeColDrop && activeColDrop.rowId === row.id && activeColDrop.colIndex === colIndex;

                      return (
                        <div
                          key={colIndex}
                          className={`canvas-column ${col.elements.length === 0 ? 'empty-col' : ''}`}
                          style={{
                            width: col.width || '100%',
                            border: isColActiveDrop ? '2px dashed var(--primary)' : '1px dashed rgba(0,0,0,0.06)',
                            backgroundColor: isColActiveDrop ? 'var(--primary-light)' : 'transparent'
                          }}
                          onDragOver={(e) => handleColDragOver(e, row.id, colIndex)}
                          onDragLeave={() => setActiveColDrop(null)}
                          onDrop={(e) => handleColDrop(e, row.id, colIndex)}
                        >
                          {col.elements.length === 0 ? (
                            <div className="column-empty-placeholder">
                              {isColActiveDrop ? 'Drop Content!' : 'Drop block here'}
                            </div>
                          ) : (
                            col.elements.map(elem => renderElement(elem, row.id, colIndex))
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Drop zone after every row */}
                <div
                  className={`canvas-drop-zone ${activeRowDropIndex === rowIndex + 1 ? 'active' : ''}`}
                  onDragOver={(e) => handleRowDragOver(e, rowIndex + 1)}
                  onDragLeave={() => setActiveRowDropIndex(null)}
                  onDrop={(e) => handleRowDrop(e, rowIndex + 1)}
                />
              </React.Fragment>
            );
          })
        )}
        {settings.customCSS && (
          <style dangerouslySetInnerHTML={{ __html: settings.customCSS }} />
        )}
      </div>
    </div>
  );
}
