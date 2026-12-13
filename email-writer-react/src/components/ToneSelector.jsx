import PropTypes from 'prop-types';
import { Box, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';

const TONES = [
  { value: 'professional', label: 'Professional' },
  { value: 'friendly', label: 'Friendly' },
  { value: 'casual', label: 'Casual' },
  { value: 'academic', label: 'Academic' },
  { value: 'concise', label: 'Concise' },
];

/**
 * Tone selector rendered as a pill-style toggle button group.
 * Falls back cleanly when disabled (during generation).
 */
export default function ToneSelector({ value, onChange, disabled }) {
  return (
    <Box sx={{ mb: 2.5 }}>
      <Typography
        variant="subtitle2"
        sx={{ mb: 1, fontWeight: 600, color: 'text.primary', fontSize: '0.875rem' }}
      >
        Reply Tone
      </Typography>

      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={(_, newTone) => { if (newTone !== null) onChange(newTone); }}
        disabled={disabled}
        aria-label="reply tone"
        sx={{
          flexWrap: 'wrap',
          gap: 0.75,
          '& .MuiToggleButtonGroup-grouped': {
            border: '1px solid #E2E8F0 !important',
            borderRadius: '8px !important',
            mr: 0,
          },
        }}
      >
        {TONES.map((tone) => (
          <ToggleButton
            key={tone.value}
            value={tone.value}
            aria-label={tone.label}
            sx={{
              px: 2,
              py: 0.75,
              fontSize: '0.8125rem',
              fontWeight: 500,
              color: 'text.secondary',
              textTransform: 'none',
              '&.Mui-selected': {
                bgcolor: '#EEF2FF',
                color: 'primary.main',
                fontWeight: 600,
                borderColor: '#A5B4FC !important',
              },
              '&.Mui-selected:hover': {
                bgcolor: '#E0E7FF',
              },
            }}
          >
            {tone.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
}

ToneSelector.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

ToneSelector.defaultProps = {
  disabled: false,
};
