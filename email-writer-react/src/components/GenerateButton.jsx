import PropTypes from 'prop-types';
import { Button, CircularProgress } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

/**
 * Primary CTA button that triggers email generation.
 * Shows a spinner + "Generating…" label while loading.
 */
export default function GenerateButton({ onClick, loading, disabled }) {
  return (
    <Button
      variant="contained"
      color="primary"
      fullWidth
      size="large"
      onClick={onClick}
      disabled={disabled || loading}
      startIcon={
        loading
          ? <CircularProgress size={18} sx={{ color: 'inherit' }} />
          : <AutoAwesomeIcon />
      }
      aria-label={loading ? 'Generating reply…' : 'Generate reply'}
      sx={{ py: 1.5, fontSize: '0.9375rem' }}
    >
      {loading ? 'Generating…' : 'Generate Reply'}
    </Button>
  );
}

GenerateButton.propTypes = {
  onClick: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
};

GenerateButton.defaultProps = {
  loading: false,
  disabled: false,
};
