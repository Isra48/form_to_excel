type StepPaginationControlsProps = {
  currentStep: number;
  totalSteps: number;
  isFirstStep: boolean;
  isLastFormStep: boolean;
  nextDisabled: boolean;
  prevDisabled?: boolean;
  loading?: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSubmit: () => void;
};

const StepPaginationControls = ({
  currentStep,
  totalSteps,
  isFirstStep,
  isLastFormStep,
  nextDisabled,
  prevDisabled,
  loading,
  onPrev,
  onNext,
  onSubmit,
}: StepPaginationControlsProps) => {
  return (
    <div className="step-controls">
      <p className="step-controls__label">Paso {currentStep} de {totalSteps}</p>
      <div className="step-controls__buttons">
        <button type="button" onClick={onPrev} disabled={isFirstStep || prevDisabled || loading}>
          Anterior
        </button>

        {!isLastFormStep ? (
          <button type="button" onClick={onNext} disabled={nextDisabled || loading}>
            Siguiente
          </button>
        ) : (
          <button type="button" onClick={onSubmit} disabled={nextDisabled || loading}>
            {loading ? 'Enviando...' : 'Enviar'}
          </button>
        )}
      </div>
    </div>
  );
};

export default StepPaginationControls;
