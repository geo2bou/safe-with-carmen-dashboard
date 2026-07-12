import { Grid, Paper, Stack, Typography, Box } from '@mui/material';
import Groups2RoundedIcon from '@mui/icons-material/Groups2Rounded';
import VerifiedUserRoundedIcon from '@mui/icons-material/VerifiedUserRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import ReportGmailerrorredRoundedIcon from '@mui/icons-material/ReportGmailerrorredRounded';

const iconMap = {
  workers: {
    icon: <Groups2RoundedIcon sx={{ color: '#0f766e' }} />,
    bg: 'rgba(15, 118, 110, 0.10)',
  },
  compliance: {
    icon: <VerifiedUserRoundedIcon sx={{ color: '#15803d' }} />,
    bg: 'rgba(34, 197, 94, 0.10)',
  },
  alerts: {
    icon: <WarningAmberRoundedIcon sx={{ color: '#d97706' }} />,
    bg: 'rgba(245, 158, 11, 0.12)',
  },
  critical: {
    icon: <ReportGmailerrorredRoundedIcon sx={{ color: '#dc2626' }} />,
    bg: 'rgba(239, 68, 68, 0.10)',
  },
};

function KpiCards({ stats }) {
  return (
    <Grid container spacing={2.5}>
      {stats.map((item) => {
        const iconConfig = iconMap[item.key];

        return (
          <Grid key={item.key} size={{ xs: 12, sm: 6, xl: 3 }}>
            <Paper
              sx={{
                p: 2.5,
                borderRadius: 2,
                border: '1px solid rgba(148, 163, 184, 0.16)',
                background:
                  'linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(248,250,252,1) 100%)',
                boxShadow: '0 20px 40px rgba(15, 23, 42, 0.05)',
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
                <Stack spacing={0.8}>
                  <Typography variant="body2" color="text.secondary">
                    {item.label}
                  </Typography>
                  <Typography variant="h4" fontWeight={800}>
                    {item.value}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {item.helper}
                  </Typography>
                </Stack>

                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    display: 'grid',
                     placeItems: 'center',
                    borderRadius: '16px',
                    backgroundColor: iconConfig.bg
                  }}
                >
                  {iconConfig.icon}
                </Box>
              </Stack>
            </Paper>
          </Grid>
        );
      })}
    </Grid>
  );
}

export default KpiCards;