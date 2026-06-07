import { Component, HostListener, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  @ViewChild('builderFrame') builderFrame!: ElementRef<HTMLIFrameElement>;

  // Host state
  currentTemplateJson: string = '';
  compiledHtml: string = '';
  showHtmlPreview: boolean = false;
  lastSavedTime: string = 'Never';

  // Handle messages from the embedded iframe builder
  @HostListener('window:message', ['$event'])
  onMessageReceived(event: MessageEvent) {
    // Basic source verification (can be tightened in production)
    const data = event.data;
    if (!data) return;

    // 1. Listen for auto-save notifications
    if (data.type === 'TEMPLATE_CHANGED') {
      this.currentTemplateJson = JSON.stringify(data.template, null, 2);
      this.lastSavedTime = new Date().toLocaleTimeString();
    }

    // 2. Listen for explicit export results
    if (data.type === 'TEMPLATE_OUTPUT') {
      this.currentTemplateJson = JSON.stringify(data.template, null, 2);
      this.compiledHtml = data.html;
      this.showHtmlPreview = true;
      this.lastSavedTime = new Date().toLocaleTimeString();
    }
  }

  // Request outputs from the builder iframe
  requestCompiledOutput() {
    const iframe = this.builderFrame.nativeElement;
    iframe.contentWindow?.postMessage({
      type: 'GET_TEMPLATE'
    }, '*');
  }

  // Load sample template into the builder iframe
  loadTemplate(type: 'welcome' | 'receipt' | 'promo') {
    let selectedTemplate = null;

    if (type === 'welcome') {
      selectedTemplate = WELCOME_BOILERPLATE;
    } else if (type === 'receipt') {
      selectedTemplate = RECEIPT_BOILERPLATE;
    } else if (type === 'promo') {
      selectedTemplate = PROMO_BOILERPLATE;
    }

    if (selectedTemplate) {
      const iframe = this.builderFrame.nativeElement;
      iframe.contentWindow?.postMessage({
        type: 'LOAD_TEMPLATE',
        template: selectedTemplate
      }, '*');
    }
  }

  downloadHtml() {
    if (!this.compiledHtml) return;
    const blob = new Blob([this.compiledHtml], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'angular-compiled-email.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
}

// Simple boilerplates for Angular side loading demonstration
const WELCOME_BOILERPLATE = {
  settings: {
    backgroundColor: "#e0f2fe",
    canvasBackground: "#ffffff",
    contentWidth: "600px",
    fontFamily: "Inter, Arial, sans-serif",
    textColor: "#0f172a"
  },
  rows: [
    {
      id: "row-ang-welcome",
      style: { padding: "40px 20px", backgroundColor: "#ffffff" },
      columns: [
        {
          width: "100%",
          elements: [
            {
              id: "ang-welcome-text",
              type: "text",
              content: `<h1 style="color: #0369a1; text-align: center; font-family: sans-serif; font-size: 26px;">Loaded from Angular!</h1><p style="text-align: center; font-size: 15px; color: #334155; line-height: 1.6;">This template was injected into the React builder iframe by the Angular host application.</p>`,
              style: { color: "#334155", fontSize: "15px", textAlign: "center" }
            },
            {
              id: "ang-welcome-btn",
              type: "button",
              content: "Callback Triggered!",
              url: "#",
              style: {
                backgroundColor: "#0369a1",
                textColor: "#ffffff",
                borderRadius: "20px",
                padding: "10px 24px",
                fontSize: "14px",
                alignment: "center",
                marginTop: "15px"
              }
            }
          ]
        }
      ]
    }
  ]
};

const RECEIPT_BOILERPLATE = {
  settings: {
    backgroundColor: "#f1f5f9",
    canvasBackground: "#ffffff",
    contentWidth: "600px",
    fontFamily: "Georgia, serif",
    textColor: "#334155"
  },
  rows: [
    {
      id: "row-ang-receipt",
      style: { padding: "30px 20px", backgroundColor: "#ffffff" },
      columns: [
        {
          width: "100%",
          elements: [
            {
              id: "ang-rec-text",
              type: "text",
              content: `<h2 style="color: #475569; text-align: center;">Subscription Invoice</h2><p style="text-align: center; font-size: 14px;"><strong>Order ID:</strong> #ANG-55091<br><strong>Date:</strong> May 20, 2026</p>`,
              style: { color: "#334155", fontSize: "14px", textAlign: "center" }
            },
            {
              id: "ang-rec-divider",
              type: "divider",
              style: { color: "#cbd5e1", thickness: "1px", marginTop: "15px", marginBottom: "15px" }
            },
            {
              id: "ang-rec-spacer",
              type: "spacer",
              style: { height: "20px" }
            }
          ]
        }
      ]
    }
  ]
};

const PROMO_BOILERPLATE = {
  settings: {
    backgroundColor: "#fdf2f8",
    canvasBackground: "#ffffff",
    contentWidth: "600px",
    fontFamily: "Inter, Arial, sans-serif",
    textColor: "#0f172a"
  },
  rows: [
    {
      id: "row-ang-promo",
      style: { padding: "40px 20px", backgroundColor: "#ec4899" },
      columns: [
        {
          width: "100%",
          elements: [
            {
              id: "ang-promo-text",
              type: "text",
              content: `<h2 style="color: #ffffff; text-align: center;">🔥 Flash Deal 🔥</h2><p style="text-align: center; font-size: 16px; color: #fdf2f8;">Save 40% on all enterprise plans today.</p>`,
              style: { color: "#ffffff", fontSize: "16px", textAlign: "center" }
            }
          ]
        }
      ]
    }
  ]
};
