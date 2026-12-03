
import { useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { FileText, X } from "lucide-react";

interface UploadAreaProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
}

// Supported resume file formats.
const ACCEPTED_EXTENSIONS = [
  ".pdf",
  ".doc",
  ".docx",
];

// Maximum file size: 10 MB.
const MAX_FILE_SIZE = 10 * 1024 * 1024;


/* ==========================================
   Custom upload icon

   Figma properties:
   Width: 58px
   Height: 39px
   Top: 381px
   Left: 1317px
   Color: #1849D6
   ========================================== */

function ResumeUploadIcon({
  hasFile,
}: {
  hasFile: boolean;
}) {
  return (
    <svg
      className="upload-icon"
      xmlns="http://www.w3.org/2000/svg"
      width="58"
      height="39"
      viewBox="0 0 58 39"
      fill="none"
      aria-hidden="true"
      style={{
        width: "8.4672%",
        minWidth: "32px",
        height: "auto",
        aspectRatio: "58 / 39",
        color: "#1849D6",
        flexShrink: 0,
        position: hasFile ? "static" : "absolute",
        top: hasFile ? undefined : "38.0952%",
        left: hasFile ? undefined : "50.51%",
        transform: hasFile
          ? "none"
          : "translateX(-50%)",
        margin: hasFile ? "0 0 12px" : 0,
      }}
    >
      {/* Closed cloud outline */}
      <path
        d="
          M14 36.5
          C7.5 36.5 2.5 31.5 2.5 25
          C2.5 18.5 7.5 13.5 14 13
          C17 6.5 22.5 2.5 29 2.5
          C38 2.5 44 9 45 17
          C51 17 55.5 21.5 55.5 27
          C55.5 32.5 51 36.5 45 36.5
          Z
        "
        stroke="currentColor"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Solid upward arrow */}
      <path
        d="
          M29 12.5
          L19.5 22
          H25.5
          V29.5
          H32.5
          V22
          H38.5
          Z
        "
        fill="currentColor"
      />
    </svg>
  );
}


/* ==========================================
   Format file size
   ========================================== */

function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}


/* ==========================================
   Upload area component
   ========================================== */

export default function UploadArea({
  file,
  onFileChange,
}: UploadAreaProps) {

  const inputRef = useRef<HTMLInputElement>(null);

  const dragCounter = useRef(0);

  const [isDragging, setIsDragging] =
    useState(false);

  const [error, setError] =
    useState("");


  /* ========================================
     File validation
     ======================================== */

  const validateFile = (
    selectedFile: File
  ): boolean => {

    const fileName =
      selectedFile.name.toLowerCase();

    const isValidFormat =
      ACCEPTED_EXTENSIONS.some((extension) =>
        fileName.endsWith(extension)
      );

    if (!isValidFormat) {
      setError(
        "Please select a PDF, DOC or DOCX file."
      );

      return false;
    }

    if (selectedFile.size === 0) {
      setError(
        "The selected file is empty."
      );

      return false;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError(
        "The file size must not exceed 10 MB."
      );

      return false;
    }

    setError("");

    return true;
  };


  /* ========================================
     Process selected file
     ======================================== */

  const processFile = (
    selectedFile: File
  ) => {

    if (!validateFile(selectedFile)) {
      return;
    }

    onFileChange(selectedFile);

    setError("");
  };


  /* ========================================
     Open file selection dialog
     ======================================== */

  const handleOpenFileDialog = () => {
    inputRef.current?.click();
  };


  /* ========================================
     Handle file input
     ======================================== */

  const handleFileChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {

    const selectedFile =
      event.target.files?.[0];

    if (selectedFile) {
      processFile(selectedFile);
    }

    // Allow the same file to be selected again.
    event.target.value = "";
  };


  /* ========================================
     Drag enter
     ======================================== */

  const handleDragEnter = (
    event: DragEvent<HTMLDivElement>
  ) => {

    event.preventDefault();

    event.stopPropagation();

    dragCounter.current += 1;

    if (
      Array.from(
        event.dataTransfer.types
      ).includes("Files")
    ) {
      setIsDragging(true);
    }
  };


  /* ========================================
     Drag over
     ======================================== */

  const handleDragOver = (
    event: DragEvent<HTMLDivElement>
  ) => {

    event.preventDefault();

    event.stopPropagation();

    event.dataTransfer.dropEffect = "copy";
  };


  /* ========================================
     Drag leave
     ======================================== */

  const handleDragLeave = (
    event: DragEvent<HTMLDivElement>
  ) => {

    event.preventDefault();

    event.stopPropagation();

    dragCounter.current = Math.max(
      0,
      dragCounter.current - 1
    );

    if (dragCounter.current === 0) {
      setIsDragging(false);
    }
  };


  /* ========================================
     File drop
     ======================================== */

  const handleDrop = (
    event: DragEvent<HTMLDivElement>
  ) => {

    event.preventDefault();

    event.stopPropagation();

    dragCounter.current = 0;

    setIsDragging(false);

    const droppedFiles =
      event.dataTransfer.files;

    if (droppedFiles.length > 1) {
      setError(
        "Please upload only one resume file."
      );

      return;
    }

    const droppedFile = droppedFiles[0];

    if (droppedFile) {
      processFile(droppedFile);
    }
  };


  /* ========================================
     Remove selected file
     ======================================== */

  const handleRemoveFile = () => {

    onFileChange(null);

    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };


  /* ========================================
     Component rendering
     ======================================== */

  return (
    <div className="upload-container">

      {/* Hidden native file input */}

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleFileChange}
        aria-label="Select resume file"
        hidden
      />


      {/* Drag and drop upload area */}

      <div
        className={[
          "upload-area",
          isDragging ? "is-dragging" : "",
          file ? "has-file" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >

        {/* Clickable upload trigger */}

        <button
          type="button"
          className="upload-trigger"
          onClick={handleOpenFileDialog}
          aria-label={
            file
              ? "Replace resume file"
              : "Select resume file"
          }
          aria-describedby="upload-description"
        >

          {/* Custom Figma upload icon */}

          <ResumeUploadIcon
            hasFile={Boolean(file)}
          />


          {/* Upload instructions */}

          <span
            id="upload-description"
            className="upload-description"
            style={{
              position: file
                ? "static"
                : "absolute",
              top: file
                ? undefined
                : "51.5%",
              left: file
                ? undefined
                : "50%",
              transform: file
                ? "none"
                : "translateX(-50%)",
            }}
          >
            {isDragging
              ? "Drop your resume file here"
              : file
                ? "Click or drag to replace your resume"
                : "Drag your resume file to this area, or click on the area to select the appropriate file to upload"}
          </span>

        </button>


        {/* Selected file preview */}

        {file && (
          <div
            className="file-preview"
            aria-live="polite"
          >

            <div className="file-icon">
              <FileText
                size={22}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </div>

            <div className="file-information">

              <span
                className="file-name"
                title={file.name}
              >
                {file.name}
              </span>

              <span className="file-size">
                {formatFileSize(file.size)}
              </span>

            </div>

            <button
              type="button"
              className="remove-file"
              onClick={handleRemoveFile}
              aria-label="Remove selected file"
              title="Remove file"
            >
              <X
                size={18}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>

          </div>
        )}

      </div>


      {/* Validation error message */}

      {error && (
        <p
          className="error-message"
          role="alert"
        >
          {error}
        </p>
      )}

    </div>
  );
}