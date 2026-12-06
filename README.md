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


## Guided user journey

### Start on the upload screen

- Open the local Vite address printed in the terminal.
- The progress indicator starts at the third of three steps.
- The upload card offers file selection and optional completion.
- The introductory text says the file remains on this device.
- No sign-in or upload request is part of this prototype.

### Navigate the step previews

- Select Last step to view the second step preview.
- Select Next step to return to the third step.
- Continue backward until the first step is reached.
- Last step is disabled at step one.
- The progress indicator updates as the current step changes.
- The first two steps do not collect additional form fields.
- A valid selection remains in App state while navigating.
- The upload control appears only on the final step.

### Select a file and finish

- Choose one file through the picker or drag and drop.
- Review the visible file name and formatted size.
- Remove or replace the selection if needed.
- Select Finish with or without a file.
- The completion message reflects whether a file was selected.
- Select Start again to clear the File and return to step three.
- Refreshing the page resets the in-memory application state.

## File validation reference

The upload component validates the first selected file and rejects multiple
files when the browser provides more than one item.

| Validation check | Accepted condition | User-facing result |
| --- | --- | --- |
| Number of files | Exactly one | Multiple files are rejected |
| Filename suffix | .pdf, .doc, or .docx | Other suffixes are rejected |
| File byte length | Greater than zero | Empty files are rejected |
| Maximum size | At most 10 × 1024 × 1024 bytes | Larger files are rejected |
| Selection state | Valid file object | Name and size are displayed |

The extension comparison is case-insensitive because the name is converted to
lowercase before checking the accepted suffixes.

The size check uses bytes. Ten megabytes in the implementation is 10,485,760
bytes. A file exactly at that byte limit is accepted.

The picker has an accept hint for common resume types. The application also
checks the selected filename after selection. The browser hint alone is not the
validation rule.

The component does not inspect a document's internal file signature.

The component does not open, parse, scan, or render a resume.

The client-side validation improves feedback but is not a server security
boundary. Any future upload service must validate input again on the server.

The component selects the first item only after confirming there is a single
item in the file list.

When the file picker is closed without a selection, the component keeps its
existing selection and does not create a new error.

When a valid file is removed, the selected File value becomes null.

When a user chooses another valid file, the prior File reference is replaced.

When validation fails, the component shows the error and preserves the current
valid selection.

## File size formatting

The displayed size is formatted for readability.

| File length | Display style |
| ---: | --- |
| Less than 1,024 bytes | Whole bytes |
| At least 1,024 and below 1 MiB | One decimal place in KB |
| At least 1 MiB | Two decimal places in MB |

The displayed value is a label for the selected local file.

It does not represent an upload progress measurement.

There is no upload progress because the page does not upload the file.

The underlying validation always uses the original byte length.

## Component responsibilities

### App component

- Holds the currently selected File or null.
- Holds the current step number.
- Holds whether the user has finished.
- Decides whether to show the upload area or a step preview.
- Moves forward through the two preview steps.
- Finishes from the upload step.
- Resets the selection and returns to the upload step.
- Moves focus to the new card title after the screen changes.
- Passes the File and selection callback to UploadArea.
- Passes current and total steps to StepIndicator.
- Displays a completion message that reflects the current selection.
- Does not make a network request.

### UploadArea component

- Provides the hidden file input.
- Opens the picker from an accessible button.
- Accepts drag and drop of local files.
- Tracks drag state for visual feedback.
- Validates file count, suffix, size, and empty selection.
- Reports a valid file through the supplied callback.
- Displays validation feedback.
- Displays a selected file preview.
- Allows replacing or removing the selection.
- Clears the native input after selection so the same file can be selected again.
- Creates instance-specific accessibility IDs with useId.
- Does not upload the file.

### StepIndicator component

- Receives the current step and total number of steps.
- Clamps the displayed current step to a valid range.
- Calculates the filled track percentage.
- Marks completed, current, and pending steps.
- Uses a check icon for completed steps.
- Exposes progressbar semantics.
- Announces the step value to assistive technology.
- Treats the decorative track and circles as hidden from screen readers.

## State transitions

| Current state | Action | Next state |
| --- | --- | --- |
| Step one | Select Next step | Step two |
| Step two | Select Last step | Step one |
| Step two | Select Next step | Step three |
| Step three with no file | Select Finish | Completed without a file |
| Step three with a file | Select Finish | Completed with a file |
| Any completed state | Select Start again | Step three with no file |
| Upload step with a valid file | Select Remove | Upload step with no file |
| Upload step with a valid file | Select a replacement | Upload step with replacement |
| Upload step | Choose invalid file | Upload step with validation message |

Step navigation uses bounded state updates. The current step cannot become less
than one or greater than the total step count.

The completed state is managed separately from the numeric step.

The selected File remains available while moving between step previews.

Finishing does not require a file selection.

Starting again clears both the finished state and the selected file.

## Accessibility and keyboard review

The interface includes several accessible interaction details. Review them
when changing the upload area, step controls, or completion view.

### Keyboard checks

- Use Tab to move through the interactive controls.
- Use Shift+Tab to move backward through the controls.
- Confirm the upload trigger can be activated with Enter.
- Confirm the upload trigger can be activated with Space.
- Use the native file picker to select a local file.
- Confirm the remove button can be reached with the keyboard.
- Confirm step buttons have visible focus styling.
- Confirm the disabled Last step button cannot be activated on step one.
- Confirm focus moves to the card heading when the screen changes.
- Confirm Start again is reachable from the completion screen.
- Confirm focus order follows the visual reading order.
- Confirm no keyboard trap appears in the page.

### Screen reader checks

- Confirm the progress bar announces its current and maximum values.
- Confirm the progress bar gives a readable step label.
- Confirm the file picker has a descriptive accessible name.
- Confirm help text is associated with the picker.
- Confirm validation messages are announced as alerts.
- Confirm the decorative upload icon is hidden from assistive technology.
- Confirm the completion heading receives focus after finishing.
- Confirm the completion message indicates whether a file was selected.
- Confirm the selected filename is available as text.
- Confirm the illustration has alternative text.
- Confirm decorative step markers do not duplicate the progress announcement.
- Confirm control names remain meaningful without visual context.

### Visual accessibility checks

- Confirm text remains readable at browser zoom.
- Confirm keyboard focus is visible on each interactive control.
- Confirm error text is distinguishable without relying on color alone.
- Confirm button labels are not clipped at narrow widths.
- Confirm the selected file name can be identified if it is long.
- Confirm icons do not replace the accessible name of a control.
- Confirm reduced motion preferences are respected if animations are added.
- Confirm the progress indicator retains sufficient contrast.
- Confirm required controls are not distinguished only by color.
- Confirm the page remains usable when images fail to load.

## Responsive layout review

The styles use a centered page frame, aspect ratio, and container-relative
sizing. Review both wide and narrow browser windows.

- Confirm both the introduction and upload card remain visible.
- Check that the card does not cover the progress indicator.
- Check that long filenames do not cover action buttons.
- Verify error and helper text wrap without clipping.
- Verify controls remain reachable at narrow widths.
- Check whether scrolling is available when content needs more space.
- Inspect layout at 125 and 150 percent browser zoom.
- Check the illustration does not obscure text or controls.
- Record viewport dimensions when reporting a visual issue.
- Test the production preview as well as the development server.

The repository does not prescribe a single manual viewport size.

## Project file map

| File | Responsibility |
| --- | --- |
| package.json | Project name, dependencies, and npm scripts |
| package-lock.json | Locked dependency tree for reproducible install |
| index.html | HTML document and mount point |
| src/main.tsx | React root and global stylesheet imports |
| src/App.tsx | Application state and screen flow |
| src/App.css | Page and component presentation |
| src/index.css | Global reset and accessible hidden text helper |
| src/components/UploadArea.tsx | File selection and validation |
| src/components/StepIndicator.tsx | Progress display and step labels |
| public/illustration.png | Decorative page illustration |
| public/icons.svg | Local icon symbols |
| vite.config.ts | Vite build and development configuration |
| tsconfig.json | TypeScript project configuration |
| .oxlintrc.json | Lint rule configuration |

The React source is under src. Static files intended to be copied directly to
the build output are under public.

Do not edit package-lock.json by hand. Use npm commands that update the lock
file when dependencies intentionally change.

## Development commands in detail

### Install dependencies

- Open a terminal in the folder containing package.json.
- Confirm the Node.js version listed in Installation.
- Run npm ci to install the locked dependency tree.
- Run npm ci after changing machines or cleaning node_modules.
- Wait for the command to finish before starting Vite.

### Start Vite

- Run npm run dev.
- Open the address printed in the terminal.
- Keep the terminal open during use.
- If the default port is busy, use the alternate address Vite prints.
- Restart Vite after changing its configuration.

### Check and build

- Run npm run lint to check the source with Oxlint.
- Run npm run build to type-check and produce dist assets.
- Run npm run preview to serve the generated build locally.
- Confirm styles and images load in the preview.
- Rebuild after changing application files.
- Preview is a local check, not permanent hosting.

| Script | Purpose |
| --- | --- |
| npm run dev | Start the Vite development server |
| npm run lint | Run Oxlint |
| npm run build | TypeScript check and production build |
| npm run preview | Serve generated assets for local preview |

## Troubleshooting guide

| Symptom | Check |
| --- | --- |
| npm is not found | Install Node.js, reopen the terminal, and check PATH |
| npm ci fails | Check network access and run from the project root |
| Vite page will not load | Confirm the server is running at its printed address |
| File type error appears | Check for PDF, DOC, or DOCX filename suffix |
| Empty file is rejected | Select a nonempty file |
| Size error appears | Check the limit of 10 MiB in bytes |
| Multiple selection is rejected | Choose exactly one file |
| Filename is missing | Confirm the file passed validation |
| Same file must be chosen again | Reopen the picker after the input is cleared |
| Step seems stuck | Check disabled state and browser console |
| Production preview differs | Rebuild and inspect missing asset paths |
| Illustration is missing | Check public assets and the browser console |

The application checks filename suffix and byte size. It does not inspect
document contents. A future server should repeat validation on the server.

If the build reports TypeScript errors, restore the locked dependencies with
npm ci, then run npm run build again.

## Customization guide

### Change accepted formats

- Update the accepted suffix list in UploadArea.
- Update the file input accept hint.
- Update the upload instructions and error message.
- Update this README's validation table.
- Check upper and lowercase filenames.
- Remember that suffix validation does not confirm file contents.

### Change the maximum size

- Update the byte limit constant.
- Update the visible error message and instructions.
- Check a file below, at, and above the new limit.
- Keep displayed size formatting separate from exact validation.

### Add an application step

- Define what data the new step collects.
- Add state and controls for its fields.
- Update total steps and navigation bounds.
- Preserve state when navigating backward.
- Update progress semantics and the README flow.
- Test keyboard focus and error announcement behavior.

### Add a server upload

This project currently stores the File in browser state only.

- Define the authenticated endpoint and error responses.
- Repeat file type and size validation on the server.
- Define storage, retention, access, and deletion behavior.
- Explain the data flow before the browser sends a file.
- Add upload status, retry behavior, and integration tests.
- Update privacy text only after the service exists.

## Example review scenarios

| Scenario | Expected user-visible behavior |
| --- | --- |
| Finish immediately | Completion state explains no file was selected |
| Select a PDF | Name and size appear in the file preview |
| Select a DOC file | File is accepted when it meets the size rule |
| Select a DOCX file | File is accepted when it meets the size rule |
| Select a PNG file | File type error appears |
| Select an empty document | Empty file error appears |
| Select a file over 10 MB | Size error appears |
| Select two files | A single-file error appears |
| Remove a selected file | Preview clears and status reports removal |
| Replace with another valid file | The new name and size appear |
| Replace with an invalid file | Error appears and current valid selection remains |
| Navigate backward | The current selection remains in React state |
| Finish with a file | Completion message includes local selection state |
| Start again | File selection and completion state reset |
| Reload after finishing | The app returns to its initial in-memory state |
| Zoom the page | Controls remain operable and readable |
| Use keyboard only | Picker, remove, navigation, and reset can be reached |
| Disable JavaScript | The React application cannot operate |
| Block the illustration | Main controls and instructions remain available |
| Open production preview | Generated assets load from the preview server |

## Frequently asked questions

### Does the page upload a file?

No. It selects and validates a local browser File object.

### Does the page extract resume text?

No. There is no document parser in the project.

### Where is the file stored?

It remains in component memory while the page is loaded.

### Does selection survive reload?

No. Reload resets the React state.

### Can the user finish without a file?

Yes. Finish is available without a selection.

### Why are there two step previews?

They demonstrate navigation in the provided front-end design.

### Does the component inspect the file signature?

No. It checks the suffix and byte size.

### Is suffix checking enough for production?

No. A server must repeat validation and inspect its own requirements.

### What does Start again clear?

It clears the selected File and completion state and returns to step three.

### How does the screen reader learn the current step?

The indicator exposes progressbar values and text.

### Why does focus move after navigation?

App moves focus to the newly displayed card title.

### Which command prepares build output?

Run npm run build, then use npm run preview.

### Is a backend part of this repository?

No. The page is a front-end prototype.

### Can I change the appearance?

Yes. Component styles are in App.css and global styles in index.css.

### Does the project have an automated test script?

package.json defines lint and build scripts, not a test script.

## Contribution review checklist

- Keep file validation and visible help text consistent.
- Keep extension and size rules understandable.
- Preserve the optional completion flow unless product requirements change.
- Preserve file state when navigating between preview steps.
- Keep focus behavior when the displayed screen changes.
- Keep the progress indicator value and total step count in sync.
- Ensure alerts remain associated with the upload control.
- Test keyboard use after changing interactive controls.
- Test narrow and wide browser widths.
- Run npm run lint.
- Run npm run build.
- Confirm assets load in the production preview.
- Describe any change in how local files are stored.
- Update this guide when the user-visible flow changes.


## Release verification

### Before creating a build

- Confirm the project root contains package.json and package-lock.json.
- Confirm npm ci completes with the supported Node version.
- Run npm run lint and review any reported source issues.
- Run npm run build and confirm TypeScript compilation succeeds.
- Confirm the dist directory contains the built page and static assets.
- Start npm run preview and use the local preview address.
- Verify the decorative illustration loads in the preview.
- Verify the file picker opens from the visible upload button.
- Verify a valid selection displays name and size.
- Verify an invalid suffix displays the expected error.
- Verify an oversized file is rejected.
- Verify Finish works with and without a selected file.
- Verify Start again clears the selected file.
- Verify step navigation and disabled boundary controls.
- Verify keyboard focus is visible after navigation.
- Verify the progress value reflects the current step.
- Check the browser console for missing assets or runtime errors.

### Archive and handoff

- Include the source files and locked dependencies metadata.
- Exclude node_modules from the project archive.
- Exclude local build caches unless explicitly required.
- Keep package-lock.json so another user can run npm ci.
- Describe the supported Node.js versions.
- Describe the fact that no file is sent to a server.
- Describe file size and suffix behavior.
- Do not claim that the app parses or stores submitted resumes.
- Include a screenshot only when it accurately reflects the current build.
- Check links to screenshots before publishing the README.
- Reopen the extracted archive and follow the install steps once.


## Contributing

Check the picker and step navigation at phone and desktop widths. Run
`npm run lint` and `npm run build` before submitting a pull request.

## License

No repository-wide code license is declared.
