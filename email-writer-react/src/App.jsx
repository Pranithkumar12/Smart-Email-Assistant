import { useState } from 'react';
import {
  Alert,
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  Snackbar,
  Typography,
} from '@mui/material';
import Header from './components/Header';
import EmailInput from './components/EmailInput';
import ToneSelector from './components/ToneSelector';
import GenerateButton from './components/GenerateButton';
import GeneratedReplyPanel from './components/GeneratedReplyPanel';
import { generateEmailReply } from './services/emailApi';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('professional');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleGenerate = async () => {
    if (!emailContent.trim()) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const reply = await generateEmailReply(emailContent, tone);
      setGeneratedReply(reply);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to generate reply. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3 } }}>
        {/* ── Hero header ─────────────────────────────────────────────────── */}
        <Header />

        {/* ── Two-column layout ────────────────────────────────────────────── */}
        <Grid
          container
          spacing={3}
          sx={{ pb: 6 }}
          alignItems="stretch"
        >
          {/* Left column — Input */}
          <Grid item xs={12} lg={6}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: { xs: 2.5, sm: 3.5 }, height: '100%', display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5, fontSize: '1rem' }}>
                    Original Email
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8125rem' }}>
                    Paste the email you received and want to reply to.
                  </Typography>
                </Box>

                <EmailInput
                  value={emailContent}
                  onChange={setEmailContent}
                  disabled={loading}
                />

                <ToneSelector
                  value={tone}
                  onChange={setTone}
                  disabled={loading}
                />

                <GenerateButton
                  onClick={handleGenerate}
                  loading={loading}
                  disabled={!emailContent.trim()}
                />
              </CardContent>
            </Card>
          </Grid>

          {/* Right column — Output */}
          <Grid item xs={12} lg={6}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: { xs: 2.5, sm: 3.5 }, height: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5, fontSize: '1rem' }}>
                    AI Generated Reply
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8125rem' }}>
                    Review, copy, or regenerate the reply below.
                  </Typography>
                </Box>

                <GeneratedReplyPanel
                  reply={generatedReply}
                  loading={loading}
                  onRegenerate={handleGenerate}
                  onClear={() => setGeneratedReply('')}
                />
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* ── Footer ──────────────────────────────────────────────────────── */}
        <Box
          component="footer"
          sx={{
            textAlign: 'center',
            pb: 4,
            color: 'text.secondary',
          }}
        >
          <Typography variant="caption" sx={{ fontSize: '0.75rem' }}>
            AI MailCraft · Powered by Google Gemini · Replies are AI-generated — review before sending.
          </Typography>
        </Box>
      </Container>

      {/* ── Error Snackbar ───────────────────────────────────────────────── */}
      <Snackbar
        open={!!errorMsg}
        autoHideDuration={7000}
        onClose={() => setErrorMsg('')}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          severity="error"
          variant="filled"
          onClose={() => setErrorMsg('')}
          sx={{ maxWidth: 520 }}
        >
          {errorMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default App;
