import { TextField as MuiTextField } from '@mui/material';
import type { TextFieldProps } from './text-field.types';

export function TextField({
  label,
  value,
  onChange,
  onEnter,
  placeholder,
  error,
  fullWidth,
}: TextFieldProps) {
  return (
    <MuiTextField
      size="small"
      label={label}
      value={value}
      placeholder={placeholder}
      error={!!error}
      helperText={error}
      fullWidth={fullWidth}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => e.key === 'Enter' && onEnter?.()}
      sx={{ bgcolor: 'background.paper' }}
    />
  );
}
