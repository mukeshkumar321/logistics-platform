export type TextFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** Called when the user presses Enter. */
  onEnter?: () => void;
  placeholder?: string;
  /** Error message shown under the field. */
  error?: string;
  fullWidth?: boolean;
};
