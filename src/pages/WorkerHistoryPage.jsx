import { useMemo, useState } from 'react';
import {
  Box,
  Chip,
  Divider,
  FormControl,
  Grid,
  LinearProgress,
  MenuItem,
  Paper,
  Select,
  Stack,
  Typography,
} from '@mui/material';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import MonitorHeartRoundedIcon from '@mui/icons-material/MonitorHeartRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import TimelineRoundedIcon from '@mui/icons-material/TimelineRounded';
import ReportProblemRoundedIcon from '@mui/icons-material/ReportProblemRounded';
import EventNoteRoundedIcon from '@mui/icons-material/EventNoteRounded';
import Battery5BarRoundedIcon from '@mui/icons-material/Battery5BarRounded';
import CircleRoundedIcon from '@mui/icons-material/CircleRounded';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { workers } from '../data/workers';
import { incidents } from '../data/incidents';
import { workerHistory } from '../data/history';

function WorkerHistoryPage() {
  const [selectedWorkerId, setSelectedWorkerId] = useState(workers[0].id);

  const selectedWorker = useMemo(
    () => workers.find((worker) => worker.id === selectedWorkerId),
    [selectedWorkerId]
  );

  const history = workerHistory[selectedWorkerId];
  const workerIncidents = incidents.filter((item) => item.workerId === selectedWorkerId);

  const avgCompliance = Math.round(
    history.complianceTrend.reduce((sum, item) => sum + item.compliance, 0) /
      history.complianceTrend.length
  );

  const avgHeartRate = Math.round(
    history.complianceTrend.reduce((sum, item) => sum + item.heartRate, 0) /
      history.complianceTrend.length
  );

  const avgFatigue = Math.round(
    history.complianceTrend.reduce((sum, item) => sum + item.fatigue, 0) /
      history.complianceTrend.length
  );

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
        <Stack
          direction={{ xs: 'column', lg: 'row' }}
          justifyContent="space-between"
          spacing={2}
          alignItems={{ xs: 'flex-start', lg: 'center' }}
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
              <PersonRoundedIcon />
            </Box>

            <Box>
              <Typography variant="h4" fontWeight={800} sx={{ mb: 0.5 }}>
                Ιστορικό εργαζομένου
              </Typography>
            </Box>
          </Stack>

          <FormControl size="small" sx={{ minWidth: 260 }}>
            <Select
              value={selectedWorkerId}
              onChange={(e) => setSelectedWorkerId(e.target.value)}
            >
              {workers.map((worker) => (
                <MenuItem key={worker.id} value={worker.id}>
                  {worker.name} · {worker.role}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </Paper>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 4 }}>
          <SummaryCard
            icon={<TimelineRoundedIcon sx={{ color: '#0f766e' }} />}
            title="Μέση συμμόρφωση"
            value={`${avgCompliance}%`}
            subtitle="Συνολική εικόνα χρήσης ΜΑΠ"
            tone="teal"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <SummaryCard
            icon={<MonitorHeartRoundedIcon sx={{ color: '#2563eb' }} />}
            title="Μέσοι παλμοί"
            value={`${avgHeartRate} bpm`}
            subtitle="Μέση τιμή βιομετρικών δεδομένων"
            tone="blue"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <SummaryCard
            icon={<WarningAmberRoundedIcon sx={{ color: '#ea580c' }} />}
            title="Μέση κόπωση"
            value={`${avgFatigue}%`}
            subtitle="Εκτίμηση τάσης κόπωσης"
            tone="orange"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, xl: 8 }}>
          <SectionCard
            icon={<TimelineRoundedIcon sx={{ color: '#0f766e' }} />}
            title="Τάση συμμόρφωσης ΜΑΠ"
            subtitle={`Ημερήσια πορεία συμμόρφωσης για τον/την ${selectedWorker.name}`}
          >
            <Box sx={{ width: '100%', height: 320 }}>
              <ResponsiveContainer>
                <AreaChart data={history.complianceTrend}>
                  <defs>
                    <linearGradient id="complianceFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0f766e" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#0f766e" stopOpacity={0.04} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="day" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="compliance"
                    stroke="#0f766e"
                    strokeWidth={3}
                    fill="url(#complianceFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, xl: 4 }}>
          <SectionCard
            icon={<PersonRoundedIcon sx={{ color: '#2563eb' }} />}
            title="Στοιχεία εργαζομένου"
            subtitle="Σύντομη εικόνα προφίλ και τρέχουσας κατάστασης"
            fullHeight
          >
            <Stack spacing={2.2}>
              <Stack direction="row" spacing={1.2} alignItems="center">
                <Typography variant="h6" fontWeight={800}>
                  {selectedWorker.name}
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.2} alignItems="center">
                <Typography variant="body2" color="text.secondary">
                  {selectedWorker.role} · {selectedWorker.site} · {selectedWorker.zone}
                </Typography>
              </Stack>
              
              <Stack direction="row" spacing={1.2} alignItems="center">
                <Typography fontWeight={700}>Δείκτης συμμόρφωσης:</Typography>
                <Typography
                  sx={{
                    fontWeight: 700,
                    color: '#0f766e',
                  }}
                >
                  {selectedWorker.complianceScore}%
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.2} alignItems="center">
                <FavoriteRoundedIcon sx={{ fontSize: 18, color: '#000000' }} />
                <Typography variant="body2" fontWeight={700}>
                  {selectedWorker.heartRate} bpm
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.2} alignItems="center">
                {getBatteryIcon(selectedWorker.battery)}
                <Typography variant="body2" fontWeight={700}>
                  {selectedWorker.battery}%
                </Typography>
              </Stack>

              <Stack direction="row" alignItems="center" spacing={0.8}>
                <CircleRoundedIcon
                  sx={{
                    width: 15,
                    height: 20,
                    color: selectedWorker.connected ? 'success.main' : 'error.main',
                  }}
                />
                <Typography
                  variant="body2"
                  fontWeight={700}
                  color={selectedWorker.connected ? 'success.main' : 'error.main'}
                >
                  {selectedWorker.connected ? 'Συνδεδεμένο' : 'Εκτός σύνδεσης'}
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.2} alignItems="center">
                <Chip
                    label={'Κόπωση: ' + getFatigueLabel(selectedWorker.fatigue)}
                    size="small"
                    sx={{
                      fontWeight: 700,
                      color:
                        selectedWorker.fatigue === 'low'
                          ? '#15803d'
                          : selectedWorker.fatigue === 'medium'
                          ? '#d97706'
                          : '#dc2626',
                      border: '1px solid',
                      borderColor:
                        selectedWorker.fatigue === 'low'
                          ? 'rgba(21,128,61,0.28)'
                          : selectedWorker.fatigue === 'medium'
                          ? 'rgba(217,119,6,0.28)'
                          : 'rgba(220,38,38,0.28)',
                      backgroundColor:
                        selectedWorker.fatigue === 'low'
                          ? 'rgba(21,128,61,0.08)'
                          : selectedWorker.fatigue === 'medium'
                          ? 'rgba(217,119,6,0.10)'
                          : 'rgba(220,38,38,0.08)',
                    }}
                  />
              </Stack>
            </Stack>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, xl: 7 }}>
          <SectionCard
            icon={<FavoriteRoundedIcon sx={{ color: '#2563eb' }} />}
            title="Τάση βιομετρικών"
            subtitle="Μεταβολή παλμών και κόπωσης στην επιλεγμένη περίοδο"
          >
            <Box sx={{ width: '100%', height: 320 }}>
              <ResponsiveContainer>
                <LineChart data={history.complianceTrend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="day" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="heartRate"
                    name="Παλμοί"
                    stroke="#2563eb"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="fatigue"
                    name="Κόπωση"
                    stroke="#ea580c"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, xl: 5 }}>
          <SectionCard
            icon={<ReportProblemRoundedIcon sx={{ color: '#d97706' }} />}
            title="Καταγραφή παραβάσεων"
            subtitle="Πρόσφατες παραβάσεις συμμόρφωσης και προειδοποιήσεις"
            fullHeight
          >
            <Stack spacing={1.4}>
              {history.violations.map((item) => (
                <Box
                  key={item.id}
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    border: '1px solid rgba(148, 163, 184, 0.16)',
                    backgroundColor: '#fff',
                  }}
                >
                  <Stack spacing={1}>
                    <Stack direction="row" justifyContent="space-between" spacing={2} alignItems="center">
                      <Typography fontWeight={700}>{item.type}</Typography>
                      <Chip
                        label={getSeverityLabel(item.severity)}
                        size="small"
                        color={getSeverityColor(item.severity)}
                        sx={{
                          fontWeight: 700,
                          color:
                            item.severity === 'critical'
                              ? '#d97706'
                              : item.severity === 'high'
                              ? '#dc2626'
                              : '#15803d',
                          border: '1px solid',
                          borderColor:
                            item.severity === 'critical'
                              ? 'rgba(217,119,6,0.28)'
                              : item.severity === 'high'
                              ? 'rgba(220,38,38,0.28)'
                              : 'rgba(21,128,61,0.28)',
                          backgroundColor:
                            item.severity === 'critical'
                              ? 'rgba(217,119,6,0.10)'
                              : item.severity === 'high'
                              ? 'rgba(220,38,38,0.08)'
                              : 'rgba(21,128,61,0.08)',
                        }}
                      />
                    </Stack>

                    <Typography variant="body2" color="text.secondary">
                      Ημερομηνία: {item.date}
                    </Typography>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <SectionCard
            icon={<EventNoteRoundedIcon sx={{ color: '#0f766e' }} />}
            title="Μητρώο συμβάντων"
            subtitle="Ιστορικό περιστατικών και συνθηκών για τον επιλεγμένο εργαζόμενο"
          >
            <Stack spacing={1.5}>
              {workerIncidents.length === 0 ? (
                <Box
                  sx={{
                    py: 5,
                    textAlign: 'center',
                    borderRadius: 2,
                    backgroundColor: '#f8fafc',
                    border: '1px dashed rgba(148, 163, 184, 0.4)',
                  }}
                >
                  <Typography fontWeight={700}>Δεν υπάρχουν καταγεγραμμένα συμβάντα</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Δεν υπάρχει ιστορικό περιστατικών για τον συγκεκριμένο εργαζόμενο στο δείγμα δεδομένων.
                  </Typography>
                </Box>
              ) : (
                workerIncidents.map((incident, index) => (
                  <Box
                    key={incident.id || `${incident.workerId}-${incident.date}-${index}`}
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      border: '1px solid rgba(148, 163, 184, 0.16)',
                      backgroundColor: '#fff',
                    }}
                  >
                    <Stack
                      direction={{ xs: 'column', md: 'row' }}
                      justifyContent="space-between"
                      spacing={2}
                    >
                      <Box>
                        <Typography fontWeight={700}>
                          {incident.type} · {incident.date}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Καιρός: {incident.conditions.weather} · Θερμοκρασία: {incident.conditions.tempC}°C ·
                          Βάρδια: {incident.conditions.shift}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Κόπωση: {getFatigueLabel(incident.conditions.fatigue)} · ΜΑΠ:{' '}
                          {incident.conditions.ppeOk ? 'Επαρκή' : 'Ελλιπή'}
                        </Typography>
                      </Box>

                      <Chip
                        label={getSeverityLabel(incident.severity)}
                        color={getSeverityColor(incident.severity)}
                        size="small"
                        sx={{
                          alignSelf: 'flex-start',
                          fontWeight: 700,
                          color:
                            incident.severity === 'critical'
                              ? '#d97706'
                              : incident.severity === 'high'
                              ? '#dc2626'
                              : '#15803d',
                          border: '1px solid',
                          borderColor:
                            incident.severity === 'critical'
                              ? 'rgba(217,119,6,0.28)'
                              : incident.severity === 'high'
                              ? 'rgba(220,38,38,0.28)'
                              : 'rgba(21,128,61,0.28)',
                          backgroundColor:
                            incident.severity === 'critical'
                              ? 'rgba(217,119,6,0.10)'
                              : incident.severity === 'high'
                              ? 'rgba(220,38,38,0.08)'
                              : 'rgba(21,128,61,0.08)',
                        }}
                      />
                    </Stack>
                  </Box>
                ))
              )}
            </Stack>
          </SectionCard>
        </Grid>
      </Grid>
    </Stack>
  );
}

function SectionCard({ icon, title, subtitle, children, fullHeight = false }) {
  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: 2,
        height: fullHeight ? '100%' : 'auto',
        border: '1px solid rgba(148, 163, 184, 0.16)',
        boxShadow: '0 20px 40px rgba(15, 23, 42, 0.05)',
        background:
          'linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(248,250,252,1) 100%)',
      }}
    >
      <Stack spacing={2}>
        <Stack direction="row" spacing={1.2} alignItems="center">
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '16px',
              display: 'grid',
              placeItems: 'center',
              backgroundColor: 'rgba(15, 118, 110, 0.08)',
              flexShrink: 0,
            }}
          >
            {icon}
          </Box>

          <Box>
            <Typography variant="h6" fontWeight={800}>
              {title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {subtitle}
            </Typography>
          </Box>
        </Stack>

        {children}
      </Stack>
    </Paper>
  );
}

function SummaryCard({ icon, title, value, subtitle, tone }) {
  const tones = {
    teal: { bg: 'rgba(15, 118, 110, 0.10)', color: '#0f766e' },
    blue: { bg: 'rgba(37, 99, 235, 0.10)', color: '#2563eb' },
    orange: { bg: 'rgba(234, 88, 12, 0.10)', color: '#ea580c' },
  };

  return (
    <Paper
      sx={{
        p: 2.5,
        borderRadius: 2,
        border: '1px solid rgba(148, 163, 184, 0.16)',
        boxShadow: '0 20px 40px rgba(15, 23, 42, 0.05)',
      }}
    >
      <Stack direction="row" justifyContent="space-between" spacing={2}>
        <Box>
          <Typography variant="body2" color="text.secondary">
            {title}
          </Typography>
          <Typography variant="h4" fontWeight={800} sx={{ color: tones[tone].color }}>
            {value}
          </Typography>
          <Box
            sx={{
              mt: 1,
              px: 1.2,
              py: 0.6,
              borderRadius: 2,
              width: 'fit-content',
              backgroundColor: tones[tone].bg,
            }}
          >
            <Typography variant="caption" sx={{ color: tones[tone].color, fontWeight: 700 }}>
              {subtitle}
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            width: 52,
            height: 52,
            display: 'grid',
            placeItems: 'center',
            borderRadius: '16px',
            backgroundColor: tones[tone].bg,
            flexShrink: 0,
          }}
        >
          {icon}
        </Box>
      </Stack>
    </Paper>
  );
}

function getSeverityColor(severity) {
  
  if (severity === 'critical') {
    return 'error';
  }
  
  if (severity === 'high') {
    return 'warning';
  }

  return 'default';
}

function getSeverityLabel(severity) {
  
  if (severity === 'critical') {
     return 'Κρίσιμο';
  }
  
  if (severity === 'high') {
    return 'Υψηλό';
  }

  return 'Χαμηλό';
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
    return <Battery5BarRoundedIcon sx={{ fontSize: 18, color: 'success.main' }} />;
  }
  
  if (battery > 40) {
    return <Battery5BarRoundedIcon sx={{ fontSize: 18, color: 'warning.main' }} />;
  }
  
  return <Battery5BarRoundedIcon sx={{ fontSize: 18, color: 'error.main' }} />;
}

export default WorkerHistoryPage;