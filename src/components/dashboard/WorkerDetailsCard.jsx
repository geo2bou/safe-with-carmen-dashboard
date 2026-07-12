import {
  Box,
  Chip,
  Divider,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import CancelRoundedIcon from '@mui/icons-material/CancelRounded';
import BatteryFullRoundedIcon from '@mui/icons-material/BatteryFullRounded';
import Battery5BarRoundedIcon from '@mui/icons-material/Battery5BarRounded';
import Battery3BarRoundedIcon from '@mui/icons-material/Battery3BarRounded';
import Battery1BarRoundedIcon from '@mui/icons-material/Battery1BarRounded';
import CircleRoundedIcon from '@mui/icons-material/CircleRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';

function getFatigueColor(fatigue) {

  if (fatigue === 'low') {
    return 'success';
  }
  
  if (fatigue === 'medium') {
      return 'warning';
  }
  
  return 'error';
}

function getFatigueLabel(fatigue) {
  
  if (fatigue === 'low') {
    return 'Χαμηλή';
  }
  
  if (fatigue === 'medium') { 
    return 'Μέτρια';
  }
 
  return 'Υψηλή';
}

function getBatteryIcon(battery) {

  if (battery > 75) {
    return <BatteryFullRoundedIcon sx={{ fontSize: 18, color: '#15803d' }} />;
  }

  if (battery > 50) {
    return <Battery5BarRoundedIcon sx={{ fontSize: 18, color: '#65a30d' }} />;
  }
  
  if (battery > 25) {
    return <Battery3BarRoundedIcon sx={{ fontSize: 18, color: '#d97706' }} />;
  }
  
  return <Battery1BarRoundedIcon sx={{ fontSize: 18, color: '#dc2626' }} />;
}

function PpeStatusChip({ label, ok }) {
  return (
    <Chip
      label={
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.7 }}>
          <span>{label}</span>
          {ok ? (
            <CheckCircleRoundedIcon sx={{ fontSize: 18, color: '#15803d' }} />
          ) : (
            <CancelRoundedIcon sx={{ fontSize: 18, color: '#dc2626' }} />
          )}
        </Box>
      }
      variant="outlined"
      size="small"
      sx={{
        fontWeight: 600,
        color: ok ? '#15803d' : '#dc2626',
        borderColor: ok ? 'rgba(21,128,61,0.3)' : 'rgba(220,38,38,0.3)',
        backgroundColor: ok ? 'rgba(21,128,61,0.06)' : 'rgba(220,38,38,0.06)',
        '& .MuiChip-label': {
          display: 'flex',
          alignItems: 'center',
        },
      }}
    />
  );
}

function WorkerDetailsCard({ worker }) {
  if (!worker) {
    return (
      <Paper
        sx={{
          p: 3,
          borderRadius: 2,
          border: '1px solid rgba(148, 163, 184, 0.16)',
          boxShadow: '0 20px 40px rgba(15, 23, 42, 0.05)',
        }}
      >
        <Typography fontWeight={700}>Δεν έχει επιλεγεί εργαζόμενος</Typography>
        <Typography variant="body2" color="text.secondary">
          Επίλεξε έναν εργαζόμενο από τη λίστα για να δεις ΜΑΠ, βιομετρικά και κατάσταση συσκευής.
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: 2,
        height: '100%',
        border: '1px solid rgba(148, 163, 184, 0.16)',
        boxShadow: '0 20px 40px rgba(15, 23, 42, 0.05)',
        background:
          'linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(248,250,252,1) 100%)',
      }}
    >
      <Stack spacing={2.5}>
        <Box
          sx={{
            p: 2,
            borderRadius: 2,
            background:
              'linear-gradient(135deg, rgba(15,118,110,0.10) 0%, rgba(37,99,235,0.06) 100%)',
          }}
        >
          <Typography variant="h6" fontWeight={800}>
            Λεπτομέρειες: {worker.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {worker.role} · {worker.site} · {worker.zone}
          </Typography>
        </Box>

        <Divider />

        <Stack spacing={1.2}>
          <Typography fontWeight={700}>ΜΑΠ</Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <PpeStatusChip label="Κράνος" ok={worker.ppe.helmet} />
            <PpeStatusChip label="Γιλέκο" ok={worker.ppe.vest} />
            <PpeStatusChip label="Γάντια" ok={worker.ppe.gloves} />
          </Stack>
        </Stack>

        <Divider />

        <Stack spacing={1.2}>
          <Typography fontWeight={700}>Βιομετρικά</Typography>

          <Stack direction="row" justifyContent="space-between" spacing={1.5} alignItems="center">
            <FavoriteRoundedIcon sx={{ fontSize: 18, color: '#000000' }} />
            <Typography variant="body2" fontWeight={700}>
              {worker.heartRate} bpm
            </Typography>

            <Chip
              label={'Κόπωση: ' + getFatigueLabel(worker.fatigue)}
              size="small"
              sx={{
                fontWeight: 700,
                color:
                  worker.fatigue === 'low'
                    ? '#15803d'
                    : worker.fatigue === 'medium'
                    ? '#d97706'
                    : '#dc2626',
                border: '1px solid',
                borderColor:
                  worker.fatigue === 'low'
                    ? 'rgba(21,128,61,0.28)'
                    : worker.fatigue === 'medium'
                    ? 'rgba(217,119,6,0.28)'
                    : 'rgba(220,38,38,0.28)',
                backgroundColor:
                  worker.fatigue === 'low'
                    ? 'rgba(21,128,61,0.08)'
                    : worker.fatigue === 'medium'
                    ? 'rgba(217,119,6,0.10)'
                    : 'rgba(220,38,38,0.08)',
              }}
            />
          </Stack>
        </Stack>

        <Divider />

        <Stack spacing={1.2}>
          <Typography fontWeight={700}>Συσκευή</Typography>

          <Stack direction="row" justifyContent="space-between" spacing={1.5} alignItems="center">
            {getBatteryIcon(worker.battery)}
            <Typography variant="body2" fontWeight={700}>
              {worker.battery}%
            </Typography>

            <CircleRoundedIcon
              sx={{
                width: 15,
                height: 20,
                color: worker.connected ? 'success.main' : 'error.main',
              }}
            />
        
            <Typography
              variant="body2"
              fontWeight={700}
              color={worker.connected ? 'success.main' : 'error.main'}
            >
              {worker.connected ? 'Συνδεδεμένο' : 'Εκτός σύνδεσης'}
            </Typography>
          </Stack>

          <LinearProgress
            variant="determinate"
            value={worker.battery}
            color={worker.battery > 50 ? 'success' : worker.battery > 25 ? 'warning' : 'error'}
            sx={{ height: 10, borderRadius: 999 }}
          />
        </Stack>

        <Divider />

        <Box
          sx={{
            p: 2,
            borderRadius: 2,
            backgroundColor: 'rgba(15, 118, 110, 0.08)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1.2,
              flexWrap: 'nowrap',
              whiteSpace: 'nowrap',
              width: '100%',
            }}
          >
            <Typography
              sx={{
                fontWeight: 700,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              Δείκτης συμμόρφωσης:
            </Typography>

            <Typography
              sx={{
                fontSize: '2rem',
                fontWeight: 800,
                color: 'primary.main',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              {worker.complianceScore}%
            </Typography>
          </Box>
        </Box>
      </Stack>
    </Paper>
  );
}

export default WorkerDetailsCard;