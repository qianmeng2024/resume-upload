import { useId, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { FileText, X } from "lucide-react";

interface UploadAreaProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
}

const ACCEPTED_EXTENSIONS = [".pdf", ".doc", ".docx"];
const MAX_FILE_SIZE = 10 * 1024 * 1024;

function ResumeUploadIcon() {
  return (
    <svg
      className="upload-icon"
      xmlns="http://www.w3.org/2000/svg"
      width="58"
      height="39"
      viewBox="0 0 58 39"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14 36.5 C7.5 36.5 2.5 31.5 2.5 25
           C2.5 18.5 7.5 13.5 14 13 C17 6.5 22.5 2.5 29 2.5
           C38 2.5 44 9 45 17 C51 17 55.5 21.5 55.5 27
           C55.5 32.5 51 36.5 45 36.5 Z"
        stroke="currentColor"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M29 12.5 L19.5 22 H25.5 V29.5 H32.5 V22 H38.5 Z"
        fill="currentColor"
      />
    </svg>
  );
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileError(file: File): string {
  const name = file.name.toLowerCase();

  if (!ACCEPTED_EXTENSIONS.some((extension) => name.endsWith(extension))) {
    return "Please select a PDF, DOC or DOCX file.";
  }

  if (file.size === 0) {
    return "The selected file is empty.";
  }

  if (file.size > MAX_FILE_SIZE) {
    return "The file size must not exceed 10 MB.";
  }

  return "";
}

export default function UploadArea({ file, onFileChange }: UploadAreaProps) {
  const id = useId();
  const descriptionId = `${id}-description`;
  const errorId = `${id}-error`;
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dragDepth = useRef(0);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const selectFile = (files: FileList | null) => {
    if (!files?.length) {
      return;
    }

    const selectedFile = files[0];
    const validationError = files.length > 1
      ? "Please select only one resume file."
      : getFileError(selectedFile);

    setError(validationError);
    if (validationError) {
      setStatus("");
      return;
    }

    onFileChange(selectedFile);
    setStatus(`${selectedFile.name} selected.`);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    selectFile(event.currentTarget.files);
    // Clearing the input allows the same local file to be selected again.
    event.currentTarget.value = "";
  };

  const handleDragEnter = (event: DragEvent<HTMLDivElement>) => {
    if (!event.dataTransfer.types.includes("Files")) {
      return;
    }

    event.preventDefault();
    dragDepth.current += 1;
    setIsDragging(true);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = event.dataTransfer.types.includes("Files") ? "copy" : "none";
  };

  const handleDragLeave = () => {
    dragDepth.current = Math.max(0, dragDepth.current - 1);
    if (dragDepth.current === 0) {
      setIsDragging(false);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    dragDepth.current = 0;
    setIsDragging(false);
    selectFile(event.dataTransfer.files);
  };

  const handleRemoveFile = () => {
    onFileChange(null);
    setError("");
    setStatus("Resume removed.");
    triggerRef.current?.focus();
  };

  let description = "Drag your resume here or select a file. PDF, DOC or DOCX, up to 10 MB.";
  if (isDragging) {
    description = "Drop your resume file here";
  } else if (file) {
    description = "Select or drop a replacement";
  }

  return (
    <div className="upload-container">
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_EXTENSIONS.join(",")}
        onChange={handleFileChange}
        hidden
      />

      <div
        className={["upload-area", isDragging && "is-dragging", file && "has-file"]
          .filter(Boolean)
          .join(" ")}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <button
          ref={triggerRef}
          type="button"
          className="upload-trigger"
          onClick={() => inputRef.current?.click()}
          aria-label={file ? "Replace resume file" : "Select resume file"}
          aria-describedby={error ? `${descriptionId} ${errorId}` : descriptionId}
        >
          <ResumeUploadIcon />
          <span id={descriptionId} className="upload-description">
            {description}
          </span>
        </button>

        {file && (
          <div className="file-preview">
            <div className="file-icon">
              <FileText size={22} strokeWidth={1.8} aria-hidden="true" />
            </div>
            <div className="file-information">
              <span className="file-name" title={file.name}>{file.name}</span>
              <span className="file-size">{formatFileSize(file.size)}</span>
            </div>
            <button
              type="button"
              className="remove-file"
              onClick={handleRemoveFile}
              aria-label="Remove selected file"
              title="Remove file"
            >
              <X size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <p id={errorId} className={error ? "error-message" : "visually-hidden"} role="alert">
        {error}
      </p>
      <p className="visually-hidden" role="status">
        {status}
      </p>
    </div>
  );
}
