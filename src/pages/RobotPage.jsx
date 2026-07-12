import {
  Box,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import BatteryChargingFullRoundedIcon from '@mui/icons-material/BatteryChargingFullRounded';
import WifiRoundedIcon from '@mui/icons-material/WifiRounded';
import DirectionsWalkRoundedIcon from '@mui/icons-material/DirectionsWalkRounded';
import DeviceThermostatRoundedIcon from '@mui/icons-material/DeviceThermostatRounded';
import AirRoundedIcon from '@mui/icons-material/AirRounded';
import CircleRoundedIcon from '@mui/icons-material/CircleRounded';
import FiberManualRecordRoundedIcon from '@mui/icons-material/FiberManualRecordRounded';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import { robot } from '../data/robot';

function RobotPage() {
  
  const detections = robot.detections || [];

  const routeSteps = [
    { label: 'Zone A', color: '#22c55e' },
    { label: 'Zone B', color: '#10b981' },
    { label: 'Αποθήκη', color: '#d97706' },
    { label: 'Zone C', color: '#dc2626' },
    { label: 'Είσοδος', color: '#94a3b8' },
  ];

  return (
    <Stack spacing={3.5}>
      <Paper
        sx={{
          p: { xs: 2.5, md: 3.5 },
          borderRadius: 2,
          background:
            'linear-gradient(135deg, rgba(15,118,110,0.12) 0%, rgba(37,99,235,0.08) 100%)',
          border: '1px solid rgba(148, 163, 184, 0.16)',
          boxShadow: '0 20px 40px rgba(15, 23, 42, 0.05)',
        }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: '16px',
              display: 'grid',
              placeItems: 'center',
              backgroundColor: 'rgba(15,118,110,0.10)',
              color: '#0f766e',
              flexShrink: 0,
            }}
          >
            <SmartToyIcon />
          </Box>

          <Box>
            <Typography variant="h4" fontWeight={800}>
              Δεδομένα από το robot - Unitree
            </Typography>
          </Box>
        </Stack>
      </Paper>

      <Stack spacing={2.5}>
        <Stack direction={{ xs: 'column', xl: 'row' }} spacing={2.5}>
          <Paper
            sx={{
              flex: 1.65,
              p: 2,
              borderRadius: 2,
              border: '1px solid rgba(148, 163, 184, 0.16)',
              boxShadow: '0 20px 40px rgba(15, 23, 42, 0.05)',
              background: 'linear-gradient(180deg, #122033 0%, #0f1b2d 100%)',
            }}
          >
            <Stack spacing={1.5}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ width: '100%' }}
              >
                <Typography sx={{ color: '#dbeafe', fontWeight: 700 }}>
                  LIVE · {robot.model} — κάμερα περιπολίας
                </Typography>

                <Stack
                  direction="row"
                  spacing={0.7}
                  alignItems="center"
                  sx={{ ml: 'auto', mt: 0.5 }}
                >
                  <Typography
                    variant="caption"
                    sx={{ color: '#ef4444', fontWeight: 800, letterSpacing: '0.04em' }}
                  >
                    REC
                  </Typography>
                  <CircleRoundedIcon sx={{ fontSize: 14, color: '#ef4444' }} />
                </Stack>
              </Stack>

              <Box
                sx={{
                  position: 'relative',
                  minHeight: { xs: 300, md: 390 },
                  borderRadius: 2,
                  background:
                    'linear-gradient(180deg, rgba(35,55,79,1) 0%, rgba(31,50,72,1) 100%)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  overflow: 'hidden',
                }}
              >
                <DetectionBox
                  top="22%"
                  left="14%"
                  width="16%"
                  height="42%"
                  color="#34d399"
                  label="Εργαζόμενος · ΜΑΠ ✓"
                />

                <DetectionBox
                  top="26%"
                  left="57%"
                  width="14%"
                  height="40%"
                  color="#f87171"
                  label="Λείπει κράνος ✕"
                />

                <DetectionBox
                  top="46%"
                  left="76%"
                  width="12%"
                  height="20%"
                  color="#f5c35b"
                  label="Εμπόδιο ζώνης"
                />

                <Box
                  sx={{
                    position: 'absolute',
                    left: 14,
                    bottom: 10,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.8,
                  }}
                >
                  <FiberManualRecordRoundedIcon sx={{ fontSize: 10, color: '#ef4444' }} />
                  <Typography variant="caption" sx={{ color: '#cbd5e1' }}>
                    Zone A · 03:41:27 · ταχύτητα 0.8 m/s
                  </Typography>
                </Box>
              </Box>
            </Stack>
          </Paper>

          <Stack flex={1} spacing={2.5}>
            <Paper
              sx={{
                p: 2.3,
                borderRadius: 2,
                border: '1px solid rgba(148, 163, 184, 0.16)',
                boxShadow: '0 20px 40px rgba(15, 23, 42, 0.05)',
              }}
            >
              <Stack spacing={2}>
                <Typography variant="h6" fontWeight={800}>
                  Κατάσταση robot
                </Typography>

                <StatusRow
                  icon={<BatteryChargingFullRoundedIcon sx={{ fontSize: 18, color: '#84cc16' }} />}
                  label="Μπαταρία"
                  value={`${robot.battery}%`}
                  valueColor="#15803d"
                />

                <StatusRow
                  icon={<WifiRoundedIcon sx={{ fontSize: 18, color: '#f59e0b' }} />}
                  label="Σύνδεση"
                  value={robot.signal || 'Σταθερή'}
                  valueColor="#15803d"
                />

                <StatusRow
                  icon={<DirectionsWalkRoundedIcon sx={{ fontSize: 18, color: '#b45309' }} />}
                  label="Λειτουργία"
                  value={getModeLabel(robot.mode)}
                  valueColor="#1e3a8a"
                />

                <StatusRow
                  icon={<DeviceThermostatRoundedIcon sx={{ fontSize: 18, color: '#ef4444' }} />}
                  label="Θερμοκρασία παρ/μ."
                  value={`${robot.tempC}°C`}
                  valueColor="#b45309"
                />

                <StatusRow
                  icon={<AirRoundedIcon sx={{ fontSize: 18, color: '#38bdf8' }} />}
                  label="Ανίχνευση αερίων"
                  value={getGasLabel(robot.gas)}
                  valueColor="#15803d"
                />
              </Stack>
            </Paper>

            <Paper
              sx={{
                p: 2.3,
                borderRadius: 2,
                border: '1px solid rgba(148, 163, 184, 0.16)',
                boxShadow: '0 20px 40px rgba(15, 23, 42, 0.05)',
              }}
            >
              <Stack spacing={2}>
                <Typography variant="h6" fontWeight={800}>
                  Ανιχνεύσεις (τελευταία περιπολία)
                </Typography>

                <Stack spacing={1.1}>
                  {detections.map((item, index) => (
                    <DetectionListRow
                      key={item.id || `${item.time}-${index}`}
                      color={getDetectionAccent(item.severity)}
                      text={getDetectionText(item)}
                      time={item.time}
                    />
                  ))}
                </Stack>
              </Stack>
            </Paper>
          </Stack>
        </Stack>

        <Paper
          sx={{
            p: 2.5,
            borderRadius: 2,
            border: '1px solid rgba(148, 163, 184, 0.16)',
            boxShadow: '0 20px 40px rgba(15, 23, 42, 0.05)',
          }}
        >
          <Stack spacing={2.2}>
            <Typography variant="h6" fontWeight={800}>
              Διαδρομή περιπολίας · κάλυψη ζωνών
            </Typography>

            <Box sx={{ px: { xs: 1, md: 3 }, pt: 1, pb: 0.5 }}>
              <Box
                sx={{
                  position: 'relative',
                  height: 54,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    height: 3,
                    borderRadius: 999,
                    backgroundColor: '#dbe3ee',
                  }}
                />

                <Box
                  sx={{
                    width: '100%',
                    display: 'grid',
                    gridTemplateColumns: `repeat(${routeSteps.length}, 1fr)`,
                    alignItems: 'center',
                  }}
                >
                  {routeSteps.map((step) => (
                    <Stack key={step.label} spacing={1} alignItems="center">
                      <Box
                        sx={{
                          width: 18,
                          height: 18,
                          borderRadius: '50%',
                          backgroundColor: step.color,
                          border: '3px solid #fff',
                          boxShadow: '0 4px 10px rgba(15, 23, 42, 0.12)',
                          zIndex: 1,
                        }}
                      />
                      <Typography
                        variant="body2"
                        fontWeight={700}
                        color="text.secondary"
                        textAlign="center"
                      >
                        {step.label}
                      </Typography>
                    </Stack>
                  ))}
                </Box>
              </Box>
            </Box>
          </Stack>
        </Paper>
      </Stack>
    </Stack>
  );
}

function DetectionBox({ top, left, width, height, color, label }) {

  return (
    <Box
      sx={{
        position: 'absolute',
        top,
        left,
        width,
        height,
        border: `3px solid ${color}`,
        boxShadow: `0 0 0 1px rgba(255,255,255,0.05), inset 0 0 0 1px rgba(255,255,255,0.05)`,
      }}
    >
      <Typography
        sx={{
          position: 'absolute',
          top: -24,
          left: -2,
          fontSize: '0.78rem',
          fontWeight: 700,
          color,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </Typography>
    </Box>
  );
}

function StatusRow({ icon, label, value, valueColor }) {

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      sx={{ width: '100%' }}
    >
      <Stack
        direction="row"
        spacing={1.2}
        alignItems="center"
        sx={{
          minWidth: 0,
          width: '58%',
        }}
      >
        {icon}
        <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
          {label}
        </Typography>
      </Stack>

      <Typography
        variant="body2"
        fontWeight={800}
        sx={{
          color: valueColor,
          width: '42%',
          textAlign: 'right',
          whiteSpace: 'nowrap',
        }}
      >
        {value}
      </Typography>
    </Stack>
  );
}

function DetectionListRow({ color, text, time }) {
  
  return (
    <Box
      sx={{
        px: 1.4,
        py: 1.15,
        borderRadius: 2,
        border: `1px solid ${hexToRgba(color, 0.22)}`,
        backgroundColor: hexToRgba(color, 0.07),
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ width: '100%' }}
      >
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{
            minWidth: 0,
            flex: 1,
            pr: 1.5,
          }}
        >
          <CircleRoundedIcon
            sx={{
              fontSize: 10,
              color,
              flexShrink: 0,
            }}
          />

          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              lineHeight: 1.2,
            }}
          >
            {text}
          </Typography>
        </Stack>

        <Typography
          variant="body2"
          fontWeight={700}
          sx={{
            color: 'text.secondary',
            width: 52,
            minWidth: 52,
            textAlign: 'right',
            lineHeight: 1.2,
            flexShrink: 0,
          }}
        >
          {time}
        </Typography>
      </Stack>
    </Box>
  );
}

function getModeLabel(mode) {

  if (mode === 'patrol') {
    return 'Αυτόνομη περιπολία';
  }

  if (mode === 'manual') {
    return 'Χειροκίνητη λειτουργία';
  }

  return mode;
}

function getGasLabel(gas) {

  if (gas === 'normal') {
    return 'Κανονική';
  }

  if (gas === 'warning') {
    return 'Προειδοποίηση';
  }

  return gas;
}

function getDetectionAccent(severity) {

  if (severity === 'critical') {
    return '#dc2626';
  }

  if (severity === 'high') {
    return '#d97706';
  }

  return '#22c55e';
}

function getDetectionText(item) {

  const type = item.type?.toLowerCase?.() || '';

  if (type.includes('helmet') || type.includes('κράνος')) {
    return `Εργαζόμενος χωρίς κράνος - ${item.zone}`;
  }

  if (type.includes('obstacle') || type.includes('εμπόδιο')) {
    return 'Εμπόδιο σε διάδρομο κυκλοφορίας';
  }

  if (type.includes('temperature') || type.includes('θερμοκρασία')) {
    return 'Υψηλή θερμοκρασία σημείου μηχα/σίου';
  }

  if (type.includes('ppe') || type.includes('worker')) {
    return 'Ο εργαζόμενος είναι με πλήρη ΜΑΠ';
  }

  return `${item.type} - ${item.zone}`;
}

function hexToRgba(hex, alpha) {

  const cleanHex = hex.replace('#', '');
  const bigint = parseInt(cleanHex, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default RobotPage;