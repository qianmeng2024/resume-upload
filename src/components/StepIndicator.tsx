
import { Check } from "lucide-react";

interface StepIndicatorProps {
  currentStep: number;
  totalSteps?: number;
}

export default function StepIndicator({
  currentStep,
  totalSteps = 3,
}: StepIndicatorProps) {
  const safeTotal = Math.max(1, totalSteps);

  const safeCurrent = Math.min(
    safeTotal,
    Math.max(1, currentStep)
  );

  const progress =
    safeTotal > 1
      ? ((safeCurrent - 1) / (safeTotal - 1)) * 100
      : 100;

  return (
    <div
      className="step-indicator"
      role="progressbar"
      aria-label="Resume upload progress"
      aria-valuemin={1}
      aria-valuemax={safeTotal}
      aria-valuenow={safeCurrent}
      aria-valuetext={`Step ${safeCurrent} of ${safeTotal}`}
    >
      <div
        className="step-track"
        aria-hidden="true"
      />

      <div
        className="step-progress"
        style={{
          width: `${progress}%`,
        }}
        aria-hidden="true"
      />

      {Array.from(
        { length: safeTotal },
        (_, index) => {
          const step = index + 1;
          const status = step < safeCurrent
            ? "completed"
            : step === safeCurrent ? "current" : "pending";

          return (
            <div
              key={step}
              className={`step-circle ${status}`}
              aria-hidden="true"
            >
              {status === "completed" ? (
                <Check
                  size={12}
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
              ) : step}
            </div>
          );
        }
      )}
    </div>
  );
}
