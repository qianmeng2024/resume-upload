# Resume Upload Page

A responsive React and TypeScript page for selecting an optional resume.
File selection and validation happen in the browser.

## Run locally

Use Node.js `^20.19.0 || >=22.12.0`. Open a terminal in the extracted
`resume-upload` folder.

```bash
npm ci
npm run dev
```

Open the URL printed by Vite, usually [localhost:5173](http://localhost:5173/).

## Check and preview

```bash
npm run lint
npm run build
npm run preview
```

## Try the flow

- Select or drag in one PDF, DOC, or DOCX file, up to 10 MB.
- Check the file name and size. Remove it or replace it to try validation.
- Move between the step previews, or choose **Finish** with or without a file.

The selected file stays in memory until you remove it, restart, or reload.
