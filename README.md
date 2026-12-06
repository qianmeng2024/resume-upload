# Resume Upload Page

## Overview

A responsive React and TypeScript page for selecting an optional resume.
File selection and validation happen in the browser.

The page presents a three step application flow. The first two steps are
navigation previews. The final step lets the user choose a resume or finish
without one. This repository implements the front end only.

## Installation

Use Node.js `^20.19.0 || >=22.12.0`. Open a terminal in the extracted
`resume-upload` folder.

```bash
npm ci
```

## Usage

```bash
npm run dev
```

Open the URL printed by Vite, usually [localhost:5173](http://localhost:5173/).

### Preview the production build

```bash
npm run build
npm run preview
```

### Try the form

- Select or drag in one PDF, DOC, or DOCX file, up to 10 MB.
- Check the file name and size. Remove it or replace it to try validation.
- Move between the step previews, or choose **Finish** with or without a file.

The selected file stays in memory until you remove it, restart, or reload.

## Application flow

1. Move through the three steps with **Last step** and **Next step**.
2. On the upload step, choose or drag in a resume.
3. Review the file name and size, then replace or remove the file if needed.
4. Select **Finish** with or without a file.
5. Reset from the completion view to try again.

The progress indicator exposes the current step to assistive technology. Errors
are announced, and the selected file stays in browser memory.

## File selection behavior

| Situation | Result |
| --- | --- |
| One PDF, DOC, or DOCX under or equal to 10 MB | Shows the selected file |
| Any other file extension | Displays an accepted file type message |
| Empty file | Displays an empty file message |
| File larger than 10 MB | Displays a size limit message |
| More than one file selected | Requests exactly one file |
| User removes a valid selection | Clears the preview and reports removal |
| User finishes without a file | Shows the no-file completion state |

The extension check uses the filename suffix. This page does not inspect the
file contents to confirm its format. The selected `File` is held in browser
memory and is not uploaded to a server by this project.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/App.tsx` | Step navigation, selection state, and completion view |
| `src/App.css` | Page layout, card styling, and responsive presentation |
| `src/index.css` | Shared browser styles and accessibility helpers |
| `src/components/UploadArea.tsx` | Picker, drag and drop, validation, file preview |
| `src/components/StepIndicator.tsx` | Three step progress display |
| `public/illustration.png` | Decorative illustration used by the page |
| `index.html` | Browser document entry point |
| `vite.config.ts` | Vite development and build configuration |

## Useful commands

```bash
npm run lint
npm run build
```

`npm run lint` checks the TypeScript and React source with Oxlint.
`npm run build` runs the TypeScript project build and creates the production
assets in `dist/`. Start `npm run preview` after a successful build to view
those assets through Vite's preview server.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| `npm ci` cannot resolve a package | Confirm network access and use the Node version listed above |
| `npm run dev` says the port is busy | Stop the other process or accept Vite's suggested alternate port |
| The page has no styles or images | Open the Vite URL and check the browser console for missing assets |
| A file is rejected | Confirm its filename ends in `.pdf`, `.doc`, or `.docx` and it is at most 10 MB |
| The build reports TypeScript errors | Run `npm ci` to restore locked dependencies, then run `npm run build` again |

The page is a visual form prototype. It does not parse resumes, persist an
application, authenticate users, or send files to a backend service.

## Contributing

Check the picker and step navigation at phone and desktop widths. Run
`npm run lint` and `npm run build` before submitting a pull request.

## License

No repository-wide code license is declared.
