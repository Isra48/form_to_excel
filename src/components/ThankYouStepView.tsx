type ThankYouStepViewProps = {
  email?: string;
  onReset: () => void;
};

const ThankYouStepView = ({ email, onReset }: ThankYouStepViewProps) => {
  return (
    <section className="thank-you-view">
      <h2>Gracias</h2>
      <p>Tu registro fue enviado correctamente.</p>
      {email ? <p className="thank-you-view__summary">Email registrado: {email}</p> : null}
      <button type="button" onClick={onReset}>Crear nuevo registro</button>
    </section>
  );
};

export default ThankYouStepView;
