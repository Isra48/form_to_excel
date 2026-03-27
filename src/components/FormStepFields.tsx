import InlineFieldError from './InlineFieldError';
import type { FieldErrors, FormFields } from '../utils/validators';

type FormStepFieldsProps = {
  stepKey: string;
  values: FormFields;
  errors: FieldErrors;
  disabled?: boolean;
  onChange: (field: keyof FormFields, value: string) => void;
};

const FormStepFields = ({ stepKey, values, errors, disabled, onChange }: FormStepFieldsProps) => {
  return (
    <div className="form-grid" aria-label={`Campos del ${stepKey}`}>
      <label>
        Nombres
        <input
          type="text"
          value={values.nombres}
          onChange={(e) => onChange('nombres', e.target.value)}
          disabled={disabled}
        />
        <InlineFieldError message={errors.nombres} />
      </label>

      <label>
        Email
        <input
          type="email"
          value={values.email}
          onChange={(e) => onChange('email', e.target.value)}
          disabled={disabled}
        />
        <InlineFieldError message={errors.email} />
      </label>

      <label>
        Apellido Paterno
        <input
          type="text"
          value={values.apellidoPaterno}
          onChange={(e) => onChange('apellidoPaterno', e.target.value)}
          disabled={disabled}
        />
        <InlineFieldError message={errors.apellidoPaterno} />
      </label>

      <label>
        Apellido Materno
        <input
          type="text"
          value={values.apellidoMaterno}
          onChange={(e) => onChange('apellidoMaterno', e.target.value)}
          disabled={disabled}
        />
        <InlineFieldError message={errors.apellidoMaterno} />
      </label>

      <fieldset className="date-group">
        <legend>Fecha de nacimiento</legend>
        <div className="date-group__inputs">
          <label>
            Día
            <input
              type="number"
              min="1"
              max="31"
              value={values.nacimientoDia}
              onChange={(e) => onChange('nacimientoDia', e.target.value)}
              disabled={disabled}
            />
            <InlineFieldError message={errors.nacimientoDia} />
          </label>
          <label>
            Mes
            <input
              type="number"
              min="1"
              max="12"
              value={values.nacimientoMes}
              onChange={(e) => onChange('nacimientoMes', e.target.value)}
              disabled={disabled}
            />
            <InlineFieldError message={errors.nacimientoMes} />
          </label>
          <label>
            Año
            <input
              type="number"
              min="1900"
              value={values.nacimientoAnio}
              onChange={(e) => onChange('nacimientoAnio', e.target.value)}
              disabled={disabled}
            />
            <InlineFieldError message={errors.nacimientoAnio} />
          </label>
        </div>
      </fieldset>

      <label>
        Género
        <select
          value={values.genero}
          onChange={(e) => onChange('genero', e.target.value)}
          disabled={disabled}
        >
          <option value="">Selecciona...</option>
          <option value="femenino">Femenino</option>
          <option value="masculino">Masculino</option>
          <option value="otro">Otro</option>
          <option value="prefiero-no-decir">Prefiero no decir</option>
        </select>
        <InlineFieldError message={errors.genero} />
      </label>

      <label>
        Teléfono móvil
        <input
          type="tel"
          inputMode="numeric"
          value={values.telefonoMovil}
          onChange={(e) => onChange('telefonoMovil', e.target.value)}
          disabled={disabled}
        />
        <InlineFieldError message={errors.telefonoMovil} />
      </label>
    </div>
  );
};

export default FormStepFields;
