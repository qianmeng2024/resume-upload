
# Resume Upload Page

A responsive resume upload page implemented with
React, TypeScript and Vite based on the provided
Figma design.

## Tech Stack

- React
- TypeScript
- Vite
- CSS3
- Lucide React
- HTML5 File API

## Features

- Responsive two-column layout
- Mobile-friendly single-column layout
- Click-to-select file upload area
- Drag-and-drop file selection
- Resume file name and size display
- Selected file removal
- File extension validation
- File size validation
- Empty file validation
- Button hover and active states
- Step progress indicator
- Optional resume selection
- Completion feedback
- Keyboard-accessible controls

## Supported File Types

- PDF
- DOC
- DOCX

The maximum supported file size is 10 MB.

## Getting Started

Tested with Node.js 24 and npm 11.

### Install Dependencies

```bash
npm ci
```

### Start Development Server

```bash
npm run dev
```

Open the following URL in your browser:

http://localhost:5173/

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```text
resume-upload/
├── public/
│   ├── favicon.svg
│   └── illustration.png
├── src/
│   ├── components/
│   │   ├── StepIndicator.tsx
│   │   └── UploadArea.tsx
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts
└── README.md
```

## Component Design

### UploadArea

Handles file selection, drag-and-drop events,
file validation, file information display
and file removal.

### StepIndicator

Displays the current step and the overall
progress of the form.

### App

Manages application state, page layout,
navigation and completion feedback.

## Responsive Design

The desktop version uses a two-column layout.

On smaller screens, the page automatically
switches to a single-column layout using
CSS media queries.

## Implementation Notes

This project is a front-end implementation.

Selected files are stored temporarily in React
state and are not uploaded to any external server.

The previous steps are demonstration placeholders
because only the final resume upload page was
provided in the design.

The page loads its illustration from `public/illustration.png`.