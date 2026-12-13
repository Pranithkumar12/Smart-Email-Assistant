import PropTypes from 'prop-types';
import { Box, TextField, Typography } from '@mui/material';

const MAX_CHARS = 10000;

/**
 * Large textarea for pasting the original email.
 * Shows a live character counter and disables input above the backend limit.
 */
export default function EmailInput({ value, onChange, disabled }) {
  const remaining = MAX_CHARS - value.length;
  const isNearLimit = remaining < 500;
  const isOverLimit = remaining < 0;

  return (
    <Box>
      <Typography
        variant="subtitle2"
        sx={{ mb: 1, fontWeight: 600, color: 'text.primary', fontSize: '0.875rem' }}
      >
        Original Email
      </Typography>

      <TextField
        fullWidth
        multiline
        rows={10}
        variant="outlined"
        placeholder="Paste the email you want to reply to..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        inputProps={{ maxLength: MAX_CHARS, 'aria-label': 'Original email content' }}
        sx={{
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#FAFAFA',
            fontSize: '0.9rem',
            lineHeight: 1.7,
          },
        }}
      />

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 0.5 }}>
        <Typography
          variant="caption"
          sx={{
            color: isOverLimit ? 'error.main' : isNearLimit ? 'warning.main' : 'text.secondary',
            fontWeight: isNearLimit ? 600 : 400,
          }}
        >
          {value.length.toLocaleString()} / {MAX_CHARS.toLocaleString()} characters
        </Typography>
      </Box>
    </Box>
  );
}

EmailInput.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

EmailInput.defaultProps = {
  disabled: false,
};
