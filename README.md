# Formulario Multi-Step (Vite + React + SCSS)

Aplicación de formulario multi-step (3 pasos + vista de gracias en el mismo flujo), con validación por paso, progress bar, envío modular a Google Apps Script y manejo robusto de errores (incluyendo omisión de error visible para casos CORS-like).

## Requisitos

- Node.js 20+
- npm 10+

## Variables de entorno

Crea un archivo `.env` en la raíz:

```bash
VITE_GOOGLE_APPS_SCRIPT_URL="https://script.google.com/macros/s/TU_ID/exec"
```

## Ejecutar en local

```bash
npm install
npm run dev
```

Build de producción:

```bash
npm run build
npm run preview
```

## Estructura principal

```txt
src/
  components/
    FormStepFields.tsx
    InlineFieldError.tsx
    StepPaginationControls.tsx
    StepperProgressBar.tsx
    ThankYouStepView.tsx
  hooks/
    useMultiStepForm.ts
  services/
    googleSheetsService.ts
  styles/
    globals.scss
  utils/
    errorHandling.ts
    validators.ts
  App.tsx
  main.tsx
```

## Ejemplo de payload enviado

```json
{
  "submittedAt": "2026-03-27T04:00:00.000Z",
  "step1": {
    "nombres": "Ana María",
    "email": "ana@email.com",
    "apellidoPaterno": "López",
    "apellidoMaterno": "Hernández",
    "nacimientoDia": "12",
    "nacimientoMes": "8",
    "nacimientoAnio": "1995",
    "genero": "femenino",
    "telefonoMovil": "5512345678"
  },
  "step2": {
    "nombres": "Ana María",
    "email": "ana+2@email.com",
    "apellidoPaterno": "López",
    "apellidoMaterno": "Hernández",
    "nacimientoDia": "10",
    "nacimientoMes": "3",
    "nacimientoAnio": "1996",
    "genero": "femenino",
    "telefonoMovil": "5512345678"
  },
  "step3": {
    "nombres": "Ana María",
    "email": "ana+3@email.com",
    "apellidoPaterno": "López",
    "apellidoMaterno": "Hernández",
    "nacimientoDia": "4",
    "nacimientoMes": "1",
    "nacimientoAnio": "1997",
    "genero": "femenino",
    "telefonoMovil": "5512345678"
  }
}
```
