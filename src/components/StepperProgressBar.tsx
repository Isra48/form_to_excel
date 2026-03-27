type StepperProgressBarProps = {
  currentStep: number;
  totalSteps: number;
};

const StepperProgressBar = ({ currentStep, totalSteps }: StepperProgressBarProps) => {
  const progress = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="stepper-progress" aria-label="Progreso del formulario">
      <div className="stepper-progress__track">
        <div className="stepper-progress__value" style={{ width: `${progress}%` }} />
      </div>
      <span className="stepper-progress__text">{Math.round(progress)}%</span>
    </div>
  );
};

export default StepperProgressBar;
