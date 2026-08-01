import { useState } from 'react';
import {
  Box,
  Button,
  Container,
  CircularProgress,
  TextField,
  Typography,
} from '@mui/material';
import ToneSelector from './components/ToneSelector';
import GeneratedReplyPanel from './components/GeneratedReplyPanel';
import { generateEmailReply } from './services/emailApi';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const reply = await generateEmailReply(emailContent, tone);
      setGeneratedReply(reply);
    } catch (err) {
      console.error(err);
      setError('Failed to generate email reply. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Email Reply Generator
      </Typography>

      <Box sx={{ mx: 3 }}>
        <TextField
          fullWidth
          multiline
          rows={6}
          variant="outlined"
          label="Original Email Content"
          value={emailContent}
          onChange={(e) => setEmailContent(e.target.value)}
          sx={{ mb: 2 }}
        />

        <ToneSelector value={tone} onChange={setTone} disabled={loading} />

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!emailContent || loading}
          fullWidth
        >
          {loading ? <CircularProgress size={24} /> : 'Generate Reply'}
        </Button>

        {error && (
          <Typography color="error" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}

        <GeneratedReplyPanel reply={generatedReply} />
      </Box>
    </Container>
  );
}

export default App;
