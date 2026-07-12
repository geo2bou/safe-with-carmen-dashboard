import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';

function getSeverityMeta(severity) {
  if (severity === 'critical') {
    return {
      label: 'CRITICAL',
      color: '#dc2626',
      bg: 'rgba(220, 38, 38, 0.07)',
      border: 'rgba(220, 38, 38, 0.24)',
      chipBg: 'rgba(220, 38, 38, 0.10)',
    };
  }

  if (severity === 'high') {
    return {
      label: 'HIGH',
      color: '#d97706',
      bg: 'rgba(217, 119, 6, 0.06)',
      border: 'rgba(217, 119, 6, 0.22)',
      chipBg: 'rgba(217, 119, 6, 0.10)',
    };
  }

  return {
    label: 'LOW',
    color: '#2563eb',
    bg: 'rgba(37, 99, 235, 0.05)',
    border: 'rgba(37, 99, 235, 0.18)',
    chipBg: 'rgba(37, 99, 235, 0.10)',
  };
}

function getTypeLabel(type) {
  if (type === 'proximity') return 'Εγγύτητα';
  if (type === 'ppe_violation') return 'Παράβαση ΜΑΠ';
  if (type === 'fatigue') return 'Κόπωση';
  if (type === 'battery') return 'Μπαταρία';
  return type;
}

function AlertsPanel({ alerts, workers, onToggleAcknowledge }) {
  const activeAlerts = alerts.filter((alert) => !alert.acknowledged);
  const acknowledgedAlerts = alerts.filter((alert) => alert.acknowledged);

  const getWorkerName = (workerId) => {
    const worker = workers.find((item) => item.id === workerId);
    return worker ? worker.name : workerId;
  };

  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: 2,
        border: '1px solid rgba(148, 163, 184, 0.16)',
        boxShadow: '0 20px 40px rgba(15, 23, 42, 0.05)',
        background:
          'linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(248,250,252,1) 100%)',
      }}
    >
      <Stack spacing={2.5}>
        <Stack direction="row" justifyContent="space-between" spacing={2.5} alignItems="center">
            <Box>
              <Typography variant="h6" fontWeight={800}>
                Ειδοποιήσεις
              </Typography>
            </Box>
            <Chip
              label={`${activeAlerts.length} ενεργές`}
              sx={{
                fontWeight: 700,
                color: '#dc2626',
                backgroundColor: 'rgba(220, 38, 38, 0.08)',
                border: '1px solid rgba(220, 38, 38, 0.16)',
              }}
            />
            <Chip
              label={`${acknowledgedAlerts.length} σε αναμονή`}
              variant="outlined"
              sx={{ fontWeight: 700 }}
            />
        </Stack>

        <Stack spacing={2.5}>
          {activeAlerts.length === 0 ? (
            <Box
              sx={{
                py: 5,
                px: 2,
                textAlign: 'center',
                borderRadius: 0,
                backgroundColor: '#f8fafc',
                border: '1px dashed rgba(148, 163, 184, 0.35)',
              }}
            >
              <Typography fontWeight={700}>Δεν υπάρχουν ενεργές ειδοποιήσεις.</Typography>
            </Box>
          ) : (
            activeAlerts.map((alert) => {
              const severity = getSeverityMeta(alert.severity);

              return (
                <Box
                  key={alert.id}
                  sx={{
                    position: 'relative',
                    p: 2,
                    pl: 2.2,
                    borderRadius: 0,
                    border: `1px solid ${severity.border}`,
                    backgroundColor: severity.bg,
                    overflow: 'hidden',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 12px 24px rgba(15, 23, 42, 0.06)',
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 10,
                      bottom: 10,
                      left: 0,
                      width: 5,
                      borderRadius: 0,
                      backgroundColor: severity.color,
                    },
                  }}
                >
                  <Stack spacing={1.2}>
                    <Stack
                      direction={{ xs: 'column', sm: 'row' }}
                      justifyContent="space-between"
                      spacing={1}
                    >
                      <Box>
                        <Typography
                          sx={{
                            fontSize: '0.82rem',
                            fontWeight: 900,
                            color: severity.color,
                            letterSpacing: '0.02em',
                          }}
                        >
                          {severity.label} · {getTypeLabel(alert.type)}
                        </Typography>

                        <Typography fontWeight={700} sx={{ mt: 0.3 }}>
                          {alert.message}
                        </Typography>
                      </Box>

                      <Typography variant="caption" color="text.secondary" sx={{ pt: 0.3 }}>
                        {alert.time}
                      </Typography>
                    </Stack>

                    <Stack
                      direction={{ xs: 'column', md: 'row' }}
                      justifyContent="space-between"
                      alignItems={{ xs: 'flex-start', md: 'center' }}
                      spacing={1}
                    >
                      <Typography variant="body2" color="text.secondary">
                        {getWorkerName(alert.workerId)} · {getTypeLabel(alert.type)}
                      </Typography>

                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => onToggleAcknowledge(alert.id)}
                        sx={{
                          minWidth: 96,
                          borderRadius: 999,
                          textTransform: 'none',
                          boxShadow: 'none',
                          backgroundColor: '#1d4f91',
                          '&:hover': {
                            backgroundColor: '#163d72',
                            boxShadow: 'none',
                          },
                        }}
                      >
                        Ack
                      </Button>
                    </Stack>
                  </Stack>
                </Box>
              );
            })
          )}
        </Stack>

        {acknowledgedAlerts.length > 0 && (
          <Stack spacing={1.2} sx={{ pt: 1 }}>
            <Typography variant="subtitle2" color="text.secondary" fontWeight={700}>
              Επιβεβαιωμένες
            </Typography>

            {acknowledgedAlerts.map((alert) => (
              <Box
                key={alert.id}
                sx={{
                  p: 1.8,
                  borderRadius: 0,
                  border: '1px dashed rgba(148, 163, 184, 0.28)',
                  backgroundColor: 'rgba(15, 23, 42, 0.02)',
                }}
              >
                <Stack
                  direction={{ xs: 'column', md: 'row' }}
                  justifyContent="space-between"
                  alignItems={{ xs: 'flex-start', md: 'center' }}
                  spacing={1}
                >
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CheckCircleRoundedIcon color="success" fontSize="small" />
                    <Box>
                      <Typography fontWeight={600}>{alert.message}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {getWorkerName(alert.workerId)} · {alert.time}
                      </Typography>
                    </Box>
                  </Stack>

                  <Button
                    size="small"
                    variant="outlined"
                    color="inherit"
                    onClick={() => onToggleAcknowledge(alert.id)}
                    sx={{
                      minWidth: 96,
                      borderRadius: 999,
                      textTransform: 'none',
                    }}
                  >
                    Επαναφορά
                  </Button>
                </Stack>
              </Box>
            ))}
          </Stack>
        )}
      </Stack>
    </Paper>
  );
}

export default AlertsPanel;