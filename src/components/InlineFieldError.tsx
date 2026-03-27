type InlineFieldErrorProps = {
  message?: string;
};

const InlineFieldError = ({ message }: InlineFieldErrorProps) => {
  if (!message) return null;
  return <small className="field-error">{message}</small>;
};

export default InlineFieldError;
