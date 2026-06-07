# Drag & Drop Responsive Email Builder

A modern, interactive, and customizable drag-and-drop email template builder built with React and Vite. It is designed to be easily embedded and controlled within host applications, such as Angular, via seamless two-way `iframe` communication.

---

## Table of Contents
- [Features](#features)
- [Project Architecture](#project-architecture)
- [Getting Started & Running Locally](#getting-started--running-locally)
  - [1. Standalone React Email Builder](#1-standalone-react-email-builder)
  - [2. Angular Host Demo Application](#2-angular-host-demo-application)
- [How to Build](#how-to-build)
  - [Build Standalone / Embedded Assets](#build-standalone--embedded-assets)
  - [Build Angular Demo App](#build-angular-demo-app)
- [Embedding as an Angular Application](#embedding-as-an-angular-application)
  - [1. Iframe Integration](#1-iframe-integration)
  - [2. Controlling Output via URL Search Params](#2-controlling-output-via-url-search-params)
  - [3. Two-Way Message Communication (postMessage API)](#3-two-way-message-communication-postmessage-api)
- [License](#license)

---

## Features

- **Drag-and-Drop Editor**: Build responsive emails visually using customizable layouts and content widgets.
- **Layouts Supported**: 
  - 1 Column (100%)
  - 2 Columns (50/50, 30/70, 70/30)
  - 3 Columns (33/33/33)
- **Content Blocks**: Text blocks, Buttons, Images, Dividers, Spacers, Social Icons, and Custom HTML snippets.
- **Real-Time Responsive Preview**: Switch between Desktop and Mobile preview modes instantaneously.
- **Undo / Redo History**: Complete state stack with keyboard shortcuts (`Cmd+Z` / `Cmd+Shift+Z` / `Ctrl+Z` / `Ctrl+Y`).
- **Import/Export Utilities**: Directly export responsive, inline-styled email-safe HTML, or download/upload raw JSON template schemas.
- **Ready for Integration**: Clean postMessage API interface for parent/host application interaction.

---

## Project Architecture

The workspace consists of two main components:
1. **React Application (The Email Builder)**: Located in the root directory and configured using [vite.config.js](file:///Users/parth.t.shah/Documents/parth/email-builder/vite.config.js). It builds static output directly into the Angular application's assets.
2. **Angular Application (The Demo Host Shell)**: Located in the [demo](file:///Users/parth.t.shah/Documents/parth/email-builder/demo/) folder. It embeds the builder React app inside an iframe and communicates with it using the standard HTML5 `window.postMessage` API.

---

## Getting Started & Running Locally

### 1. Standalone React Email Builder
To run the React email builder in isolation on your local machine:
```bash
# Install dependencies from the root directory
npm install

# Start Vite local development server
npm run dev
```
By default, the builder runs on `http://localhost:5173/`.

### 2. Angular Host Demo Application
To run the Angular application which integrates and embeds the email builder:
```bash
# Build the React email builder first so its build output assets are copied to the demo
npm run build

# Change directory to the Angular project
cd demo

# Install Angular dependencies
npm install

# Run the Angular development server
npm run start
```
Open `http://localhost:4200/` in your browser. The Angular shell dashboard will load the embedded React application and display two-way synchronization controls.

---

## How to Build

### Build Standalone / Embedded Assets
To compile the React Email Builder into production-ready static assets:
```bash
npm run build
```
The build configuration inside [vite.config.js](file:///Users/parth.t.shah/Documents/parth/email-builder/vite.config.js) specifies:
- Output Directory: `demo/public/email-builder` (defined via `build.outDir`)
- Base path URL: `./` (defined via `base` configuration)

This builds the assets directly into the Angular public directory, making them automatically accessible under the path `/email-builder/` when serving or building the Angular application.

### Build Angular Demo App
To build the complete combined Angular application (including the embedded email builder):
```bash
# 1. Compile builder assets to demo's public assets folder
npm run build

# 2. Build the Angular production build
cd demo
npm run build
```
Production build outputs will be generated inside [demo/dist/demo/](file:///Users/parth.t.shah/Documents/parth/email-builder/demo/dist/) folder.

---

## Embedding as an Angular Application

Embedding the email builder into an Angular (or any other frontend framework) host environment is straightforward.

### 1. Iframe Integration
Add an `<iframe>` inside the Angular template [app.html](file:///Users/parth.t.shah/Documents/parth/email-builder/demo/src/app/app.html):
```html
<iframe
  #builderFrame
  src="email-builder/index.html?hideImportExport=1"
  style="width: 100%; height: 100%; border: none;"
  title="Email Builder"
></iframe>
```

### 2. Controlling Output via URL Search Params
By supplying `?hideImportExport=1` in the iframe URL (or if the application detects it is running in a frame), the React builder's header toolbar automatically hides standard **Import/Export/Clear** buttons, delegating full control to your Angular application's parent dashboard UI.

### 3. Two-Way Message Communication (postMessage API)
The host Angular component [app.ts](file:///Users/parth.t.shah/Documents/parth/email-builder/demo/src/app/app.ts) communicates with the React child app [App.jsx](file:///Users/parth.t.shah/Documents/parth/email-builder/src/App.jsx) in the following ways:

#### A. Receiving Changes from the Builder (Auto-Save/Sync)
Whenever a user modifies the template in the React builder, it publishes a `TEMPLATE_CHANGED` message. The Angular app listens for it:
```typescript
// demo/src/app/app.ts
import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  currentTemplateJson: string = '';
  lastSavedTime: string = '';

  @HostListener('window:message', ['$event'])
  onMessageReceived(event: MessageEvent) {
    const data = event.data;
    if (!data) return;

    // React builder auto-save changes hook
    if (data.type === 'TEMPLATE_CHANGED') {
      this.currentTemplateJson = JSON.stringify(data.template, null, 2);
      this.lastSavedTime = new Date().toLocaleTimeString();
    }
  }
}
```

#### B. Loading/Injecting a JSON Template into the Builder
To push an existing or template boilerplate from the host Angular app into the builder:
```typescript
// Send postMessage to loaded iframe window
loadTemplate(selectedTemplate: any) {
  const iframe = this.builderFrame.nativeElement;
  iframe.contentWindow?.postMessage({
    type: 'LOAD_TEMPLATE',
    template: selectedTemplate
  }, '*');
}
```

#### C. Requesting Final HTML and JSON Configuration Output
To request compiled HTML and JSON template configuration from the builder:
```typescript
// 1. Send compilation request message to builder iframe
requestCompiledOutput() {
  const iframe = this.builderFrame.nativeElement;
  iframe.contentWindow?.postMessage({
    type: 'GET_TEMPLATE'
  }, '*');
}

// 2. Receive compilation results via the message listener
@HostListener('window:message', ['$event'])
onMessageReceived(event: MessageEvent) {
  const data = event.data;
  if (data?.type === 'TEMPLATE_OUTPUT') {
    this.currentTemplateJson = JSON.stringify(data.template, null, 2);
    this.compiledHtml = data.html; // Final inline responsive HTML output
  }
}
```

---

## License

This project is available under the terms of the [MIT License](file:///Users/parth.t.shah/Documents/parth/email-builder/LICENSE). Feel free to use, modify, and distribute it for private or commercial use.
