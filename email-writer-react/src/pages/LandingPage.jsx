import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';

import {
  Box, Button, Chip, Container, Grid, Stack,
  Typography, useTheme, useMediaQuery,
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import BoltIcon from '@mui/icons-material/Bolt';
import ExtensionIcon from '@mui/icons-material/Extension';
import TuneIcon from '@mui/icons-material/Tune';
import LockIcon from '@mui/icons-material/Lock';
import SpeedIcon from '@mui/icons-material/Speed';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

/* ─────────────────── DATA ─────────────────── */
const FEATURES = [
  {
    icon: <TuneIcon sx={{ fontSize: 28 }} />,
    color: '#4F46E5',
    bg: '#EEF2FF',
    title: '5 Reply Tones',
    desc: 'Professional, Friendly, Casual, Academic, or Concise — AI adapts its language to match your context perfectly.',
  },
  {
    icon: <BoltIcon sx={{ fontSize: 28 }} />,
    color: '#F59E0B',
    bg: '#FEF3C7',
    title: 'Instant Replies',
    desc: 'Powered by Google Gemini. Generate a polished, context-aware reply in under 5 seconds.',
  },
  {
    icon: <ExtensionIcon sx={{ fontSize: 28 }} />,
    color: '#10B981',
    bg: '#D1FAE5',
    title: 'Gmail Extension',
    desc: 'An "✨ AI Reply" button appears directly in Gmail compose. No copy-paste needed.',
  },
  {
    icon: <LockIcon sx={{ fontSize: 28 }} />,
    color: '#EF4444',
    bg: '#FEE2E2',
    title: 'Secure by Design',
    desc: 'Your Gemini API key lives only on your backend. It is never sent to the browser or extension.',
  },
  {
    icon: <SpeedIcon sx={{ fontSize: 28 }} />,
    color: '#06B6D4',
    bg: '#ECFEFF',
    title: 'Works Offline-First',
    desc: 'The backend runs locally on your machine. Your emails never leave your network.',
  },
  {
    icon: <AutoAwesomeIcon sx={{ fontSize: 28 }} />,
    color: '#7C3AED',
    bg: '#F5F3FF',
    title: 'Open Source',
    desc: 'Fully open-source Spring Boot + React. Inspect, fork, and customise it however you like.',
  },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Paste the email', desc: 'Copy the email you received and paste it into the text area.' },
  { step: '02', title: 'Choose a tone', desc: 'Pick from Professional, Friendly, Casual, Academic, or Concise.' },
  { step: '03', title: 'Generate & copy', desc: 'Click Generate. Review the AI reply, then copy it with one click.' },
];

/* ─────────────────── NAV ─────────────────── */
function Navbar({ onLaunch }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      component="nav"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        background: 'rgba(255,255,255,0.85)',
        borderBottom: '1px solid rgba(226,232,240,0.8)',
      }}
    >
      <Container maxWidth="lg">
        <Stack direction="row" alignItems="center" justifyContent="space-between" py={1.5}>
          {/* Logo */}
          <Stack direction="row" alignItems="center" spacing={1}>
            <Box
              sx={{
                width: 36, height: 36, borderRadius: 2,
                background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <AutoAwesomeIcon sx={{ color: '#fff', fontSize: 20 }} />
            </Box>
            <Typography variant="h6" fontWeight={800} color="text.primary" sx={{ letterSpacing: '-0.02em' }}>
              AI MailCraft
            </Typography>
          </Stack>

          {/* CTA */}
          <Stack direction="row" spacing={1.5} alignItems="center">
            {!isMobile && (
              <Button
                component="a"
                href="https://github.com/cherry2695/AI-MailCraft-Intelligent-Email-Generation-Platform"
                target="_blank"
                rel="noopener"
                variant="text"
                color="inherit"
                sx={{ color: 'text.secondary', fontWeight: 500 }}
              >
                GitHub
              </Button>
            )}
            <Button
              variant="contained"
              color="primary"
              endIcon={<ArrowForwardIcon />}
              onClick={onLaunch}
              size={isMobile ? 'small' : 'medium'}
            >
              Launch App
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

/* ─────────────────── HERO ─────────────────── */
function HeroSection({ onLaunch }) {
  return (
    <Box
      className="hero-gradient"
      sx={{ position: 'relative', overflow: 'hidden', pt: { xs: 8, md: 14 }, pb: { xs: 8, md: 14 } }}
    >
      {/* Decorative blobs */}
      <Box className="blob" sx={{ width: 500, height: 500, background: '#818CF8', top: -100, left: -100 }} />
      <Box className="blob" sx={{ width: 400, height: 400, background: '#67E8F9', bottom: -80, right: -80, animationDelay: '2s' }} />
      <Box className="blob" sx={{ width: 300, height: 300, background: '#C4B5FD', top: '40%', left: '40%', animationDelay: '4s' }} />

      <Container maxWidth="md" sx={{ position: 'relative', textAlign: 'center' }}>
        {/* Badge */}
        <Chip
          icon={<AutoAwesomeIcon sx={{ fontSize: '16px !important', color: '#4F46E5 !important' }} />}
          label="Powered by Google Gemini"
          size="small"
          sx={{
            mb: 3,
            px: 1,
            bgcolor: '#EEF2FF',
            color: '#4F46E5',
            fontWeight: 600,
            fontSize: '0.8125rem',
            border: '1px solid #C7D2FE',
          }}
        />

        {/* Headline */}
        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
            mb: 3,
            color: '#0F172A',
          }}
        >
          Write Better{' '}
          <Box component="span" className="gradient-text">
            Emails with AI
          </Box>
        </Typography>

        {/* Subtitle */}
        <Typography
          variant="h5"
          sx={{
            color: 'text.secondary',
            fontWeight: 400,
            fontSize: { xs: '1.1rem', md: '1.25rem' },
            mb: 5,
            maxWidth: 560,
            mx: 'auto',
            lineHeight: 1.6,
          }}
        >
          Paste any email, pick a tone, and get an AI-generated reply in seconds.
          Available as a web app and a Gmail Chrome extension.
        </Typography>

        {/* CTAs */}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" alignItems="center">
          <Button
            variant="contained"
            color="primary"
            size="large"
            endIcon={<ArrowForwardIcon />}
            onClick={onLaunch}
            sx={{ px: 4, py: 1.5, fontSize: '1rem', borderRadius: 3 }}
          >
            Try the App Free
          </Button>
          <Button
            variant="outlined"
            size="large"
            component="a"
            href="https://github.com/cherry2695/AI-MailCraft-Intelligent-Email-Generation-Platform"
            target="_blank"
            rel="noopener"
            sx={{ px: 4, py: 1.5, fontSize: '1rem', borderRadius: 3, borderColor: '#CBD5E1', color: 'text.secondary' }}
          >
            View on GitHub
          </Button>
        </Stack>

        {/* Social proof pills */}
        <Stack direction="row" spacing={2} justifyContent="center" mt={5} flexWrap="wrap" gap={1}>
          {['✓ No sign-up required', '✓ Runs locally', '✓ Open source'].map((t) => (
            <Typography key={t} variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
              {t}
            </Typography>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}

/* ─────────────────── FEATURE CARDS ─────────────────── */
function FeaturesSection() {
  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#FAFBFF' }}>
      <Container maxWidth="lg">
        <Box textAlign="center" mb={8}>
          <Chip label="Features" size="small" sx={{ mb: 2, bgcolor: '#EEF2FF', color: '#4F46E5', fontWeight: 600 }} />
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, mb: 2 }}>
            Everything you need to reply faster
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 520, mx: 'auto' }}>
            AI MailCraft is a full-stack platform — Spring Boot backend, React web app, and a Gmail Chrome extension.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {FEATURES.map((f) => (
            <Grid item xs={12} sm={6} md={4} key={f.title}>
              <Box
                sx={{
                  p: 3.5,
                  height: '100%',
                  bgcolor: '#fff',
                  borderRadius: 3,
                  border: '1px solid #F1F5F9',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    boxShadow: '0 8px 30px rgba(79,70,229,0.1)',
                    transform: 'translateY(-4px)',
                    borderColor: '#C7D2FE',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 52, height: 52, borderRadius: 2.5,
                    bgcolor: f.bg, color: f.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2.5,
                  }}
                >
                  {f.icon}
                </Box>
                <Typography variant="h6" fontWeight={700} mb={1}>{f.title}</Typography>
                <Typography variant="body2" color="text.secondary" lineHeight={1.7}>{f.desc}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

/* ─────────────────── HOW IT WORKS ─────────────────── */
function HowItWorksSection({ onLaunch }) {
  return (
    <Box sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Box textAlign="center" mb={8}>
          <Chip label="How it works" size="small" sx={{ mb: 2, bgcolor: '#D1FAE5', color: '#065F46', fontWeight: 600 }} />
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, mb: 2 }}>
            Three steps to a better reply
          </Typography>
        </Box>

        <Grid container spacing={4} alignItems="center">
          {HOW_IT_WORKS.map((item, i) => (
            <Grid item xs={12} md={4} key={item.step}>
              <Stack direction="row" spacing={3} alignItems="flex-start">
                {/* Step number */}
                <Box
                  sx={{
                    minWidth: 56, height: 56, borderRadius: 2.5,
                    background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Typography variant="h6" fontWeight={800} color="white">{item.step}</Typography>
                </Box>
                <Box>
                  <Typography variant="h6" fontWeight={700} mb={0.5}>{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary" lineHeight={1.7}>{item.desc}</Typography>
                </Box>
              </Stack>
              {/* Connector arrow */}
              {i < HOW_IT_WORKS.length - 1 && (
                <Box
                  sx={{
                    display: { xs: 'none', md: 'flex' },
                    position: 'absolute', right: -16, top: 20,
                  }}
                />
              )}
            </Grid>
          ))}
        </Grid>

        {/* Demo-style App Preview */}
        <Box
          mt={10}
          sx={{
            borderRadius: 4,
            border: '1px solid #E2E8F0',
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(79,70,229,0.12)',
          }}
        >
          {/* Browser chrome */}
          <Box sx={{ bgcolor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', px: 3, py: 1.5 }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#FCA5A5' }} />
              <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#FCD34D' }} />
              <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#6EE7B7' }} />
              <Box
                sx={{
                  ml: 2, flex: 1, maxWidth: 280, bgcolor: '#E2E8F0',
                  borderRadius: 2, px: 2, py: 0.5,
                }}
              >
                <Typography variant="caption" color="text.secondary" noWrap>
                  localhost:5173/app
                </Typography>
              </Box>
            </Stack>
          </Box>
          {/* App preview body */}
          <Box
            sx={{
              background: 'linear-gradient(135deg, #EEF2FF 0%, #F5F3FF 100%)',
              p: { xs: 3, md: 6 },
              textAlign: 'center',
            }}
          >
            <Typography variant="h5" fontWeight={700} mb={1} color="#4F46E5">
              ✨ AI MailCraft — Email Generator
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={4}>
              Paste → Pick tone → Generate → Copy
            </Typography>
            <Button
              variant="contained"
              size="large"
              color="primary"
              endIcon={<ArrowForwardIcon />}
              onClick={onLaunch}
              sx={{ px: 5, borderRadius: 3 }}
            >
              Open the App
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

/* ─────────────────── TONES SHOWCASE ─────────────────── */
const TONE_EXAMPLES = [
  { tone: 'Professional', color: '#4F46E5', bg: '#EEF2FF', sample: 'Thank you for reaching out. I will have the report delivered to you by tomorrow afternoon.' },
  { tone: 'Friendly', color: '#F59E0B', bg: '#FEF3C7', sample: "Hi! Thanks for the nudge — I'm almost done and will send it over tomorrow morning!" },
  { tone: 'Concise', color: '#10B981', bg: '#D1FAE5', sample: "Will send the report tomorrow. Let me know if you need it sooner." },
];

function TonesSection() {
  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#FAFBFF' }}>
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={5}>
            <Chip label="Tone Control" size="small" sx={{ mb: 2, bgcolor: '#EDE9FE', color: '#5B21B6', fontWeight: 600 }} />
            <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.5rem' }, mb: 2 }}>
              Same email,{' '}
              <Box component="span" className="gradient-text">five different voices</Box>
            </Typography>
            <Typography variant="body1" color="text.secondary" mb={3}>
              Pick the tone that fits your relationship and context. The AI adapts word choice, 
              formality, and structure automatically.
            </Typography>
            <Stack spacing={1.5}>
              {['Professional', 'Friendly', 'Casual', 'Academic', 'Concise'].map((t) => (
                <Stack key={t} direction="row" alignItems="center" spacing={1}>
                  <CheckCircleIcon sx={{ color: '#4F46E5', fontSize: 18 }} />
                  <Typography variant="body2" fontWeight={500}>{t}</Typography>
                </Stack>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12} md={7}>
            <Stack spacing={2}>
              {TONE_EXAMPLES.map((ex) => (
                <Box
                  key={ex.tone}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    border: `1.5px solid ${ex.color}22`,
                    bgcolor: ex.bg,
                    transition: 'transform 0.2s',
                    '&:hover': { transform: 'translateX(6px)' },
                  }}
                >
                  <Chip
                    label={ex.tone}
                    size="small"
                    sx={{ mb: 1.5, bgcolor: ex.color, color: '#fff', fontWeight: 600, fontSize: '0.75rem' }}
                  />
                  <Typography variant="body2" color="text.primary" lineHeight={1.7} fontStyle="italic">
                    &ldquo;{ex.sample}&rdquo;
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

/* ─────────────────── CTA BANNER ─────────────────── */
function CtaBanner({ onLaunch }) {
  return (
    <Box sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="md">
        <Box
          sx={{
            textAlign: 'center',
            p: { xs: 5, md: 8 },
            borderRadius: 5,
            background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #2563EB 100%)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box className="blob" sx={{ width: 300, height: 300, background: '#818CF8', top: -80, right: -80, opacity: 0.25 }} />
          <Box className="blob" sx={{ width: 200, height: 200, background: '#67E8F9', bottom: -60, left: -60, opacity: 0.2, animationDelay: '3s' }} />
          <Box sx={{ position: 'relative' }}>
            <Typography variant="h3" color="white" fontWeight={800} mb={2} sx={{ fontSize: { xs: '1.75rem', md: '2.25rem' } }}>
              Start writing smarter emails today
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.8)', mb: 4, maxWidth: 420, mx: 'auto' }}>
              Free, open-source, and runs entirely on your machine. No monthly fees.
            </Typography>
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              onClick={onLaunch}
              sx={{
                px: 5, py: 1.5, fontSize: '1rem', borderRadius: 3,
                bgcolor: '#fff', color: '#4F46E5',
                '&:hover': { bgcolor: '#F5F3FF' },
                background: '#fff',
              }}
            >
              Launch AI MailCraft
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

/* ─────────────────── FOOTER ─────────────────── */
function Footer() {
  return (
    <Box component="footer" sx={{ borderTop: '1px solid #F1F5F9', py: 4, bgcolor: '#FAFBFF' }}>
      <Container maxWidth="lg">
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems="center" spacing={2}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Box
              sx={{
                width: 28, height: 28, borderRadius: 1.5,
                background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <AutoAwesomeIcon sx={{ color: '#fff', fontSize: 16 }} />
            </Box>
            <Typography variant="body2" fontWeight={700} color="text.primary">AI MailCraft</Typography>
          </Stack>
          <Typography variant="caption" color="text.secondary">
            Built with Spring Boot · React · Google Gemini · Chrome MV3
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Open Source — MIT License
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}

Navbar.propTypes = { onLaunch: PropTypes.func.isRequired };
HeroSection.propTypes = { onLaunch: PropTypes.func.isRequired };
HowItWorksSection.propTypes = { onLaunch: PropTypes.func.isRequired };
CtaBanner.propTypes = { onLaunch: PropTypes.func.isRequired };

/* ─────────────────── PAGE ─────────────────── */
export default function LandingPage() {
  const navigate = useNavigate();
  const handleLaunch = () => navigate('/app');

  return (
    <Box>
      <Navbar onLaunch={handleLaunch} />
      <HeroSection onLaunch={handleLaunch} />
      <FeaturesSection />
      <HowItWorksSection onLaunch={handleLaunch} />
      <TonesSection />
      <CtaBanner onLaunch={handleLaunch} />
      <Footer />
    </Box>
  );
}
