import FormStepFields from './components/FormStepFields';
import StepPaginationControls from './components/StepPaginationControls';
import StepperProgressBar from './components/StepperProgressBar';
import ThankYouStepView from './components/ThankYouStepView';
import { useMultiStepForm } from './hooks/useMultiStepForm';

const App = () => {
  const {
    allSteps,
    formSteps,
    currentStep,
    activeStepKey,
    formData,
    errors,
    submitError,
    isSubmitting,
    isCurrentStepValid,
    setFieldValue,
    goNext,
    goPrev,
    submit,
    resetForm,
  } = useMultiStepForm();

  const isThankYouStep = currentStep === allSteps;

  return (
    <main className="app-shell">
      <section className="card">
        <header>
          <h1>Registro multi-step</h1>
          <p>Completa los 3 pasos para enviar tu información.</p>
          <StepperProgressBar currentStep={currentStep} totalSteps={allSteps} />
        </header>

        <div className="step-content">
          {isThankYouStep ? (
            <ThankYouStepView email={formData.step3.email} onReset={resetForm} />
          ) : (
            <FormStepFields
              stepKey={activeStepKey}
              values={formData[activeStepKey]}
              errors={errors[activeStepKey]}
              disabled={isSubmitting}
              onChange={(field, value) => setFieldValue(activeStepKey, field, value)}
            />
          )}
        </div>

        {submitError ? <div className="submit-error">{submitError}</div> : null}

        {!isThankYouStep ? (
          <StepPaginationControls
            currentStep={currentStep}
            totalSteps={allSteps}
            isFirstStep={currentStep === 1}
            isLastFormStep={currentStep === formSteps}
            nextDisabled={!isCurrentStepValid || isSubmitting}
            loading={isSubmitting}
            onPrev={goPrev}
            onNext={goNext}
            onSubmit={submit}
          />
        ) : null}
      </section>
    </main>
  );
};

export default App;
