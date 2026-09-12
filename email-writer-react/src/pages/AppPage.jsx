import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Alert, Box, Button, Container, Snackbar, Stack, Typography,
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EmailInput from '../components/EmailInput';
import ToneSelector from '../components/ToneSelector';
import GenerateButton from '../components/GenerateButton';
import GeneratedReplyPanel from '../components/GeneratedReplyPanel';
import { generateEmailReply } from '../services/emailApi';

export default function AppPage() {
  const navigate = useNavigate();
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('professional');
  const [reply, setReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!emailContent.trim()) {
      setError('Please paste an email before generating a reply.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const result = await generateEmailReply(emailContent, tone);
      setReply(result);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#F8FAFC' }}>
      {/* ── Top Nav ───────────────────────────────────── */}
      <Box
        sx={{
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          background: 'rgba(255,255,255,0.9)',
          borderBottom: '1px solid #E2E8F0',
          position: 'sticky', top: 0, zIndex: 50,
        }}
      >
        <Container maxWidth="xl">
          <Stack direction="row" alignItems="center" justifyContent="space-between" py={1.5}>
            {/* Back + Logo */}
            <Stack direction="row" alignItems="center" spacing={2}>
              <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate('/')}
                variant="text"
                size="small"
                sx={{ color: 'text.secondary', fontWeight: 500 }}
              >
                Home
              </Button>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Box
                  sx={{
                    width: 32, height: 32, borderRadius: 1.5,
                    background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  <AutoAwesomeIcon sx={{ color: '#fff', fontSize: 18 }} />
                </Box>
                <Typography variant="subtitle1" fontWeight={800} color="text.primary">
                  AI MailCraft
                </Typography>
              </Stack>
            </Stack>

            {/* Status indicator */}
            <Stack direction="row" alignItems="center" spacing={0.75}>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#10B981', boxShadow: '0 0 0 3px #D1FAE5' }} />
              <Typography variant="caption" color="text.secondary" fontWeight={500}>
                Backend connected
              </Typography>
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* ── Main content ──────────────────────────────── */}
      <Container maxWidth="xl" sx={{ py: { xs: 3, md: 5 } }}>
        {/* Page title */}
        <Box textAlign="center" mb={5}>
          <Typography
            variant="h4"
            fontWeight={800}
            sx={{ letterSpacing: '-0.02em', mb: 0.5 }}
          >
            Generate Your{' '}
            <Box component="span" className="gradient-text">AI Reply</Box>
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Paste the email · choose a tone · copy your perfect reply
          </Typography>
        </Box>

        {/* Two-column layout */}
        <Stack
          direction={{ xs: 'column', lg: 'row' }}
          spacing={3}
          alignItems="flex-start"
        >
          {/* ── Left Panel ── */}
          <Box
            sx={{
              flex: 1,
              bgcolor: '#fff',
              borderRadius: 3,
              border: '1px solid #E2E8F0',
              p: { xs: 3, md: 4 },
              boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
            }}
          >
            <Typography variant="h6" fontWeight={700} mb={3} color="text.primary">
              Input
            </Typography>

            <ToneSelector value={tone} onChange={setTone} disabled={loading} />

            <EmailInput
              value={emailContent}
              onChange={setEmailContent}
              disabled={loading}
            />

            <Box mt={3}>
              <GenerateButton
                onClick={handleGenerate}
                loading={loading}
                disabled={!emailContent.trim() || emailContent.length > 10000}
              />
            </Box>

            {/* Tips */}
            <Box
              mt={3}
              p={2}
              sx={{ bgcolor: '#F8FAFC', borderRadius: 2, border: '1px solid #F1F5F9' }}
            >
              <Typography variant="caption" color="text.secondary" fontWeight={600} display="block" mb={1}>
                💡 Tips for best results
              </Typography>
              <Stack spacing={0.5}>
                {[
                  'Include the full email thread for more context',
                  'Add a subject line if the topic needs clarification',
                  'Use Professional for work, Concise for quick acks',
                ].map((t) => (
                  <Typography key={t} variant="caption" color="text.secondary">
                    · {t}
                  </Typography>
                ))}
              </Stack>
            </Box>
          </Box>

          {/* ── Right Panel ── */}
          <Box
            sx={{
              flex: 1,
              bgcolor: '#fff',
              borderRadius: 3,
              border: '1px solid #E2E8F0',
              p: { xs: 3, md: 4 },
              boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
            }}
          >
            <Typography variant="h6" fontWeight={700} mb={3} color="text.primary">
              Generated Reply
            </Typography>

            <GeneratedReplyPanel
              reply={reply}
              loading={loading}
              onRegenerate={handleGenerate}
              onClear={() => setReply('')}
            />
          </Box>
        </Stack>
      </Container>

      {/* ── Error Snackbar ── */}
      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={() => setError('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setError('')}
          severity="error"
          variant="filled"
          sx={{ width: '100%', maxWidth: 480 }}
        >
          {error}
        </Alert>
      </Snackbar>
    </Box>
  );
}
