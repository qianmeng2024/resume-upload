
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

import UploadArea from "./components/UploadArea";
import StepIndicator from "./components/StepIndicator";

import "./App.css";

const TOTAL_STEPS = 3;

export default function App() {
  const [file, setFile] = useState<File | null>(null);

  const [currentStep, setCurrentStep] =
    useState(TOTAL_STEPS);

  const [isFinished, setIsFinished] =
    useState(false);

  // Return to the previous step.
  const handleLastStep = () => {
    setIsFinished(false);

    setCurrentStep((previousStep) =>
      Math.max(1, previousStep - 1)
    );
  };

  // Continue to the next step or finish.
  const handleFinish = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep((previousStep) =>
        Math.min(TOTAL_STEPS, previousStep + 1)
      );

      return;
    }

    // Resume selection is optional.
    // This demo does not upload files to a server.
    setIsFinished(true);
  };

  // Reset the application.
  const handleReset = () => {
    setFile(null);
    setCurrentStep(TOTAL_STEPS);
    setIsFinished(false);
  };

  return (
    <main className="resume-page">
      <div className="page-container">

        {/* Left introduction section */}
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
              Upload your resume, the platform will help
              you parse and optimize, you can also skip
              this step
            </p>
          </div>
        </section>

        {/* Original Figma illustration */}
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
                id="upload-title"
                className="card-title"
              >
                {currentStep === TOTAL_STEPS
                  ? "Upload file"
                  : `Step ${currentStep}`}
              </h2>

              {/* Resume upload area */}
              {currentStep === TOTAL_STEPS ? (
                <UploadArea
                  file={file}
                  onFileChange={setFile}
                />
              ) : (
                <div className="previous-step">
                  <h3>Step {currentStep}</h3>

                  <p>Previous step preview.</p>

                  <p>
                    This demo focuses on the resume
                    upload page.
                  </p>
                </div>
              )}

              {/* Navigation buttons */}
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
                  onClick={handleFinish}
                >
                  {currentStep === TOTAL_STEPS
                    ? "Finish"
                    : "Next step"}
                </button>
              </div>

              {/* Step progress indicator */}
              <StepIndicator
                currentStep={currentStep}
                totalSteps={TOTAL_STEPS}
              />
            </>
          ) : (
            <div
              className="success-panel"
              role="status"
            >
              <CheckCircle2
                className="success-icon"
                size={72}
                strokeWidth={1.8}
                aria-hidden="true"
              />

              <h2 id="upload-title">
                Completed!
              </h2>

              {file ? (
                <>
                  <p>
                    Your resume has been selected
                    successfully.
                  </p>

                  <div className="success-file-name">
                    {file.name}
                  </div>
                </>
              ) : (
                <p>
                  You have skipped the resume
                  upload step.
                </p>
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