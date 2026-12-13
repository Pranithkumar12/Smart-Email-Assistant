import { Box, Chip, Typography } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

/**
 * Page header with product name, tagline, and brief description.
 * Kept compact so the main content area has maximum space.
 */
export default function Header() {
  return (
    <Box
      component="header"
      sx={{
        textAlign: 'center',
        pt: { xs: 4, sm: 6 },
        pb: { xs: 3, sm: 4 },
      }}
    >
      <Chip
        icon={<AutoAwesomeIcon sx={{ fontSize: 14 }} />}
        label="Powered by Google Gemini"
        size="small"
        sx={{
          mb: 2,
          bgcolor: '#EEF2FF',
          color: 'primary.main',
          fontWeight: 600,
          fontSize: '0.75rem',
          border: '1px solid #C7D2FE',
          '& .MuiChip-icon': { color: 'primary.main' },
        }}
      />

      <Typography
        variant="h3"
        component="h1"
        sx={{
          fontWeight: 700,
          fontSize: { xs: '1.75rem', sm: '2.25rem' },
          color: 'text.primary',
          letterSpacing: '-0.5px',
          lineHeight: 1.2,
          mb: 1.5,
        }}
      >
        AI MailCraft
      </Typography>

      <Typography
        variant="subtitle1"
        sx={{
          color: 'text.secondary',
          fontSize: { xs: '0.95rem', sm: '1.05rem' },
          fontWeight: 400,
          maxWidth: 480,
          mx: 'auto',
          lineHeight: 1.6,
        }}
      >
        Turn any email into a clear, professional response with Gemini AI.
      </Typography>
    </Box>
  );
}
