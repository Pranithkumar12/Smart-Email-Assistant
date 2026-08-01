import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';

const TONE_OPTIONS = [
  { value: '', label: 'None' },
  { value: 'professional', label: 'Professional' },
  { value: 'casual', label: 'Casual' },
  { value: 'friendly', label: 'Friendly' },
  { value: 'academic', label: 'Academic' },
  { value: 'concise', label: 'Concise' },
];

/**
 * Dropdown for selecting the desired reply tone. Kept as its own component
 * so it can be reused in other screens (e.g. a future settings panel).
 */
export default function ToneSelector({ value, onChange, disabled }) {
  return (
    <FormControl fullWidth sx={{ mb: 2 }}>
      <InputLabel id="tone-select-label">Tone (Optional)</InputLabel>
      <Select
        labelId="tone-select-label"
        value={value}
        label="Tone (Optional)"
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      >
        {TONE_OPTIONS.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
