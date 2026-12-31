export type TextFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onEnter?: () => void;
  placeholder?: string;
  error?: string;
  fullWidth?: boolean;
};
