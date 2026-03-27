import { useMemo, useState } from 'react';
import { submitForm } from '../services/googleSheetsService';
import { validateFields, type FieldErrors, type FormFields } from '../utils/validators';

export type StepKey = 'step1' | 'step2' | 'step3';

type FormDataByStep = Record<StepKey, FormFields>;
type ErrorsByStep = Record<StepKey, FieldErrors>;

const EMPTY_FIELDS: FormFields = {
  nombres: '',
  email: '',
  apellidoPaterno: '',
  apellidoMaterno: '',
  nacimientoDia: '',
  nacimientoMes: '',
  nacimientoAnio: '',
  genero: '',
  telefonoMovil: '',
};

const INITIAL_DATA: FormDataByStep = {
  step1: { ...EMPTY_FIELDS },
  step2: { ...EMPTY_FIELDS },
  step3: { ...EMPTY_FIELDS },
};

const ALL_STEPS = 4;
const FORM_STEPS = 3;

export const useMultiStepForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormDataByStep>(INITIAL_DATA);
  const [errors, setErrors] = useState<ErrorsByStep>({ step1: {}, step2: {}, step3: {} });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const activeStepKey = `step${Math.min(currentStep, FORM_STEPS)}` as StepKey;

  const setFieldValue = (stepKey: StepKey, field: keyof FormFields, value: string) => {
    const sanitizedValue = field === 'telefonoMovil' ? value.replace(/\D/g, '').slice(0, 10) : value;

    setFormData((prev) => ({
      ...prev,
      [stepKey]: {
        ...prev[stepKey],
        [field]: sanitizedValue,
      },
    }));

    setErrors((prev) => ({
      ...prev,
      [stepKey]: {
        ...prev[stepKey],
        [field]: undefined,
      },
    }));
  };

  const validateStep = (stepKey: StepKey) => {
    const stepErrors = validateFields(formData[stepKey]);
    setErrors((prev) => ({ ...prev, [stepKey]: stepErrors }));
    return Object.keys(stepErrors).length === 0;
  };

  const isCurrentStepValid = useMemo(
    () => Object.keys(validateFields(formData[activeStepKey])).length === 0,
    [activeStepKey, formData],
  );

  const goNext = () => {
    if (currentStep >= FORM_STEPS) return;
    if (validateStep(activeStepKey)) {
      setCurrentStep((prev) => Math.min(prev + 1, ALL_STEPS));
    }
  };

  const goPrev = () => {
    setSubmitError(null);
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const buildPayload = () => ({
    submittedAt: new Date().toISOString(),
    ...formData,
  });

  const submit = async () => {
    if (!validateStep('step3')) return;

    setSubmitError(null);
    setIsSubmitting(true);

    const result = await submitForm(buildPayload());

    if (result.ok) {
      setCurrentStep(4);
    } else {
      const isCorsLike = result.error?.code === 'CORS_LIKE';
      if (isCorsLike && import.meta.env.DEV) {
        console.warn('[AppsScript] possible CORS issue', result.error);
      }
      if (!isCorsLike) {
        setSubmitError(result.error?.message || 'No pudimos enviar la información. Intenta de nuevo.');
      }
    }

    setIsSubmitting(false);
  };

  const resetForm = () => {
    setFormData(INITIAL_DATA);
    setErrors({ step1: {}, step2: {}, step3: {} });
    setSubmitError(null);
    setIsSubmitting(false);
    setCurrentStep(1);
  };

  return {
    allSteps: ALL_STEPS,
    formSteps: FORM_STEPS,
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
    buildPayload,
  };
};
