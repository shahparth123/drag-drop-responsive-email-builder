import React, { useState } from 'react';
import { INITIAL_TEMPLATES } from '../utils/initialTemplates';

export default function SidebarLeft({ onSelectTemplate, onDragStart, collapsed, onToggleCollapse }) {
  const [activeTab, setActiveTab] = useState('elements'); // 'elements' | 'templates'

  const layoutWidgets = [
    { label: '1 Column', cols: 1, widths: ['100%'], icon: '⬜' },
    { label: '2 Cols (50/50)', cols: 2, widths: ['50%', '50%'], icon: '🥞' },
    { label: '3 Cols (33/33/33)', cols: 3, widths: ['33.33%', '33.33%', '33.33%'], icon: '🧇' },
    { label: '2 Cols (30/70)', cols: 2, widths: ['30%', '70%'], icon: '◀️' },
    { label: '2 Cols (70/30)', cols: 2, widths: ['70%', '30%'], icon: '▶️' },
  ];

  const contentWidgets = [
    { label: 'Text Block', type: 'text', icon: '📝' },
    { label: 'Button', type: 'button', icon: '🔘' },
    { label: 'Image', type: 'image', icon: '🖼️' },
    { label: 'Divider', type: 'divider', icon: '➖' },
    { label: 'Spacer', type: 'spacer', icon: '↕️' },
    { label: 'Social Icons', type: 'social', icon: '📱' },
    { label: 'Custom HTML', type: 'htmlSnippet', icon: '💻' },
  ];

  const handleWidgetDragStart = (e, kind, payload) => {
    e.dataTransfer.setData('drag-kind', kind);
    e.dataTransfer.setData('drag-payload', JSON.stringify(payload));
    if (onDragStart) onDragStart();
  };

  return (
    <aside className={`panel ${collapsed ? 'is-collapsed' : ''}`}>
      <button 
        className="sidebar-toggle-btn sidebar-left-toggle" 
        onClick={onToggleCollapse}
        title={collapsed ? "Expand panel" : "Collapse panel"}
      >
        {collapsed ? '▶' : '◀'}
      </button>
      <div className="panel-tabs">
        <button
          className={`panel-tab ${activeTab === 'elements' ? 'active' : ''}`}
          onClick={() => setActiveTab('elements')}
        >
          🧱 Elements
        </button>
        <button
          className={`panel-tab ${activeTab === 'templates' ? 'active' : ''}`}
          onClick={() => setActiveTab('templates')}
        >
          📂 Templates
        </button>
      </div>

      <div className="panel-content">
        {activeTab === 'elements' && (
          <div>
            <div className="section-title">Layout Structures</div>
            <div className="elements-grid">
              {layoutWidgets.map((layout, i) => (
                <div
                  key={i}
                  className="element-widget"
                  draggable
                  onDragStart={(e) =>
                    handleWidgetDragStart(e, 'layout', {
                      columnsCount: layout.cols,
                      widths: layout.widths,
                    })
                  }
                >
                  <span className="element-widget-icon" style={{ fontSize: '20px' }}>
                    {layout.icon}
                  </span>
                  <span className="element-widget-label">{layout.label}</span>
                </div>
              ))}
            </div>

            <div className="section-title">Content Blocks</div>
            <div className="elements-grid">
              {contentWidgets.map((widget, i) => (
                <div
                  key={i}
                  className="element-widget"
                  draggable
                  onDragStart={(e) =>
                    handleWidgetDragStart(e, 'content', {
                      type: widget.type,
                    })
                  }
                >
                  <span className="element-widget-icon" style={{ fontSize: '20px' }}>
                    {widget.icon}
                  </span>
                  <span className="element-widget-label">{widget.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'templates' && (
          <div className="templates-list">
            <div className="section-title" style={{ marginBottom: '16px' }}>
              Select a Base Layout
            </div>
            {Object.entries(INITIAL_TEMPLATES).map(([key, template]) => (
              <div
                key={key}
                className="template-card"
                onClick={() => onSelectTemplate(key)}
              >
                <div className="template-card-title">{template.name}</div>
                <div className="template-card-desc">{template.description}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
