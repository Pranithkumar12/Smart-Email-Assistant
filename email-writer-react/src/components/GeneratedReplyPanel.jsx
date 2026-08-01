import { useState } from 'react';
import { Box, Button, Snackbar, TextField, Typography } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

/**
 * Displays the AI-generated reply in a read-only textarea, with a
 * "Copy to Clipboard" action and a small confirmation snackbar.
 */
export default function GeneratedReplyPanel({ reply }) {
  const [copied, setCopied] = useState(false);

  if (!reply) {
    return null;
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reply);
      setCopied(true);
    } catch (err) {
      console.error('Failed to copy to clipboard', err);
    }
  };

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h6" gutterBottom>
        Generated Reply
      </Typography>
      <TextField
        fullWidth
        multiline
        rows={6}
        variant="outlined"
        value={reply}
        InputProps={{ readOnly: true }}
      />
      <Button
        variant="outlined"
        startIcon={<ContentCopyIcon />}
        sx={{ mt: 2 }}
        onClick={handleCopy}
      >
        Copy to Clipboard
      </Button>
      <Snackbar
        open={copied}
        autoHideDuration={2000}
        onClose={() => setCopied(false)}
        message="Copied to clipboard"
      />
    </Box>
  );
}
