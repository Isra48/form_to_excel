export type FormFields = {
  nombres: string;
  email: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  nacimientoDia: string;
  nacimientoMes: string;
  nacimientoAnio: string;
  genero: string;
  telefonoMovil: string;
};

export type FieldErrors = Partial<Record<keyof FormFields, string>>;

const CURRENT_YEAR = new Date().getFullYear();
const MIN_YEAR = 1900;

export const isRequired = (value: string) => value.trim().length > 0;

export const isValidEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const isValidPhoneMx = (value: string) => /^\d{10}$/.test(value);

export const isValidDateParts = (dayStr: string, monthStr: string, yearStr: string) => {
  const day = Number(dayStr);
  const month = Number(monthStr);
  const year = Number(yearStr);

  if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) return false;
  if (year < MIN_YEAR || year > CURRENT_YEAR) return false;
  if (month < 1 || month > 12) return false;

  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
};

export const validateFields = (fields: FormFields): FieldErrors => {
  const errors: FieldErrors = {};

  if (!isRequired(fields.nombres)) errors.nombres = 'Nombres es obligatorio.';
  if (!isRequired(fields.email)) {
    errors.email = 'Email es obligatorio.';
  } else if (!isValidEmail(fields.email)) {
    errors.email = 'Ingresa un email válido.';
  }

  if (!isRequired(fields.apellidoPaterno)) errors.apellidoPaterno = 'Apellido paterno es obligatorio.';
  if (!isRequired(fields.apellidoMaterno)) errors.apellidoMaterno = 'Apellido materno es obligatorio.';

  if (!isRequired(fields.nacimientoDia) || !isRequired(fields.nacimientoMes) || !isRequired(fields.nacimientoAnio)) {
    if (!isRequired(fields.nacimientoDia)) errors.nacimientoDia = 'Día es obligatorio.';
    if (!isRequired(fields.nacimientoMes)) errors.nacimientoMes = 'Mes es obligatorio.';
    if (!isRequired(fields.nacimientoAnio)) errors.nacimientoAnio = 'Año es obligatorio.';
  } else if (!isValidDateParts(fields.nacimientoDia, fields.nacimientoMes, fields.nacimientoAnio)) {
    errors.nacimientoAnio = `Fecha inválida (año entre ${MIN_YEAR} y ${CURRENT_YEAR}).`;
  }

  if (!isRequired(fields.genero)) errors.genero = 'Género es obligatorio.';

  if (!isRequired(fields.telefonoMovil)) {
    errors.telefonoMovil = 'Teléfono móvil es obligatorio.';
  } else if (!isValidPhoneMx(fields.telefonoMovil)) {
    errors.telefonoMovil = 'Teléfono debe tener exactamente 10 dígitos.';
  }

  return errors;
};
