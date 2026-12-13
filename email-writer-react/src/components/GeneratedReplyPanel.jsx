import PropTypes from 'prop-types';
import { useState } from 'react';
import {
  Box,
  Button,
  IconButton,
  Snackbar,
  TextField,
  Tooltip,
  Typography,
  Fade,
  Alert,
} from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import RefreshIcon from '@mui/icons-material/Refresh';
import ClearIcon from '@mui/icons-material/Clear';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

/**
 * Right-hand panel that displays the AI-generated reply.
 * Handles three visual states: empty, loading hint, and populated.
 */
export default function GeneratedReplyPanel({ reply, loading, onRegenerate, onClear }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reply);
      setCopied(true);
    } catch {
      // clipboard access failed — button still gives visual feedback
    }
  };

  // ── Empty state ─────────────────────────────────────────────────────────────
  if (!reply && !loading) {
    return (
      <Box
        sx={{
          height: '100%',
          minHeight: 320,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          border: '2px dashed',
          borderColor: 'divider',
          borderRadius: 2,
          bgcolor: '#FAFAFA',
          p: 4,
          textAlign: 'center',
          color: 'text.secondary',
        }}
      >
        <AutoAwesomeIcon sx={{ fontSize: 36, mb: 1.5, color: '#C7D2FE' }} />
        <Typography variant="body1" sx={{ fontWeight: 500, color: 'text.secondary' }}>
          Your generated reply will appear here
        </Typography>
        <Typography variant="body2" sx={{ mt: 0.5, color: '#94A3B8', fontSize: '0.8125rem' }}>
          Paste an email on the left and click Generate Reply
        </Typography>
      </Box>
    );
  }

  // ── Populated state ──────────────────────────────────────────────────────────
  return (
    <Fade in>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.875rem' }}>
            AI Generated Reply
          </Typography>

          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <Tooltip title="Regenerate reply">
              <span>
                <IconButton
                  size="small"
                  onClick={onRegenerate}
                  disabled={loading}
                  aria-label="Regenerate reply"
                  sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
                >
                  <RefreshIcon fontSize="small" />
                </IconButton>
              </span>
            </Tooltip>
            <Tooltip title="Clear reply">
              <IconButton
                size="small"
                onClick={onClear}
                aria-label="Clear reply"
                sx={{ color: 'text.secondary', '&:hover': { color: 'error.main' } }}
              >
                <ClearIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        <TextField
          fullWidth
          multiline
          rows={14}
          variant="outlined"
          value={reply}
          InputProps={{
            readOnly: true,
            'aria-label': 'Generated email reply',
            sx: {
              fontSize: '0.9rem',
              lineHeight: 1.7,
              fontFamily: '"Inter", sans-serif',
              backgroundColor: '#FAFAFA',
            },
          }}
        />

        <Button
          variant="contained"
          startIcon={<ContentCopyIcon />}
          onClick={handleCopy}
          disabled={!reply}
          sx={{ alignSelf: 'flex-start', px: 2.5, py: 1, fontSize: '0.875rem' }}
          aria-label="Copy reply to clipboard"
        >
          {copied ? 'Copied!' : 'Copy Reply'}
        </Button>

        <Snackbar
          open={copied}
          autoHideDuration={2500}
          onClose={() => setCopied(false)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            onClose={() => setCopied(false)}
            severity="success"
            variant="filled"
            sx={{ width: '100%' }}
          >
            Reply copied to clipboard!
          </Alert>
        </Snackbar>
      </Box>
    </Fade>
  );
}

GeneratedReplyPanel.propTypes = {
  reply: PropTypes.string,
  loading: PropTypes.bool,
  onRegenerate: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
};

GeneratedReplyPanel.defaultProps = {
  reply: '',
  loading: false,
};
