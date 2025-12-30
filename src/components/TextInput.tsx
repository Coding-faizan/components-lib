type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const TextInput = (props: InputProps) => {
  return <input className="text-input" {...props} />;
};
