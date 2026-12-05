
import { useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";

import UploadArea from "./components/UploadArea";
import StepIndicator from "./components/StepIndicator";

import "./App.css";

const TOTAL_STEPS = 3;

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [currentStep, setCurrentStep] = useState(TOTAL_STEPS);
  const [isFinished, setIsFinished] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const isUploadStep = currentStep === TOTAL_STEPS;
  const screen = isFinished ? "completed" : currentStep;
  const previousScreen = useRef(screen);

  useEffect(() => {
    if (previousScreen.current !== screen) {
      previousScreen.current = screen;
      titleRef.current?.focus();
    }
  }, [screen]);

  function handleLastStep() {
    setCurrentStep((step) => Math.max(1, step - 1));
  }

  function handleContinue() {
    if (isUploadStep) {
      setIsFinished(true);
    } else {
      setCurrentStep((step) => Math.min(TOTAL_STEPS, step + 1));
    }
  }

  function handleReset() {
    setFile(null);
    setCurrentStep(TOTAL_STEPS);
    setIsFinished(false);
  }

  return (
    <main className="resume-page">
      <div className="page-container">

        <section
          className="intro-section"
          aria-labelledby="intro-title"
        >
          <div className="intro-content">
            <h1 id="intro-title">
              <span>Finish!</span>

              <span>Upload Your Resume</span>
            </h1>

            <p>
              Choose a resume or finish without one. Your selected file stays
              on this device.
            </p>
          </div>
        </section>

        <img
          className="intro-illustration"
          src={`${import.meta.env.BASE_URL}illustration.png`}
          alt="Blue cat with a smartphone and chat bubbles"
          draggable={false}
        />

        {/* Right upload card */}
        <section
          className="upload-card"
          aria-labelledby="upload-title"
        >
          {!isFinished ? (
            <>
              <h2
                ref={titleRef}
                id="upload-title"
                className="card-title"
                tabIndex={-1}
              >
                {isUploadStep ? "Upload file" : `Step ${currentStep}`}
              </h2>

              {isUploadStep ? (
                <UploadArea
                  file={file}
                  onFileChange={setFile}
                />
              ) : (
                <div className="previous-step">
                  <p>
                    This is a step preview. Select Next step to continue to
                    resume selection.
                  </p>
                </div>
              )}

              <div className="action-buttons">
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={handleLastStep}
                  disabled={currentStep === 1}
                >
                  Last step
                </button>

                <button
                  type="button"
                  className="button button-primary"
                  onClick={handleContinue}
                >
                  {isUploadStep ? "Finish" : "Next step"}
                </button>
              </div>

              <StepIndicator
                currentStep={currentStep}
                totalSteps={TOTAL_STEPS}
              />
            </>
          ) : (
            <div className="success-panel">
              <CheckCircle2
                className="success-icon"
                size={72}
                strokeWidth={1.8}
                aria-hidden="true"
              />

              <h2
                ref={titleRef}
                id="upload-title"
                aria-describedby="completion-description"
                tabIndex={-1}
              >
                Completed!
              </h2>

              <p id="completion-description">
                {file
                  ? "Your resume was selected on this device."
                  : "You finished without selecting a resume."}
              </p>

              {file && (
                <div className="success-file-name" title={file.name}>
                  {file.name}
                </div>
              )}

              <button
                type="button"
                className="button button-primary reset-button"
                onClick={handleReset}
              >
                Start again
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
