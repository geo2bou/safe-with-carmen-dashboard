import {
  Avatar,
  Box,
  Chip,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
  InputAdornment,
} from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import CancelRoundedIcon from '@mui/icons-material/CancelRounded';

function WorkersTable({
  workers,
  searchTerm,
  onSearchChange,
  selectedSite,
  onSiteChange,
  selectedWorkerId,
  onSelectWorker,
}) {
  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: 2,
        height: '100%',
        border: '1px solid rgba(148, 163, 184, 0.16)',
        boxShadow: '0 20px 40px rgba(15, 23, 42, 0.05)',
      }}
    >
      <Stack spacing={2.5}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          spacing={2}
        >
          <Box>
            <Typography variant="h6" fontWeight={800}>
              Εργαζόμενοι
            </Typography>
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <TextField
              size="small"
              placeholder="Αναζήτηση ονόματος..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              sx={{ minWidth: { xs: '100%', sm: 250 } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
            <TextField
              select
              size="small"
              value={selectedSite}
              onChange={(e) => onSiteChange(e.target.value)}
              sx={{ minWidth: 150 }}
            >
              <MenuItem value="all">Όλα τα εργοτάξια</MenuItem>
              <MenuItem value="Εργοτάξιο Α">Εργοτάξιο Α</MenuItem>
              <MenuItem value="Εργοτάξιο Β">Εργοτάξιο Β</MenuItem>
              <MenuItem value="Εργοτάξιο Γ">Εργοτάξιο Γ</MenuItem>
            </TextField>
          </Stack>
        </Stack>

        <Stack spacing={1.5}>
          {workers.length === 0 ? (
            <Box
              sx={{
                py: 6,
                px: 2,
                textAlign: 'center',
                borderRadius: 2,
                backgroundColor: '#f8fafc',
                border: '1px dashed rgba(148, 163, 184, 0.4)',
              }}
            >
              <Typography fontWeight={700}>Δεν βρέθηκαν εργαζόμενοι με αυτό το όνομα.</Typography>
            </Box>
          ) : (
            workers.map((worker) => {
              const isSelected = worker.id === selectedWorkerId;

              return (
                <Box
                  key={worker.id}
                  onClick={() => onSelectWorker(worker)}
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    cursor: 'pointer',
                    border: isSelected
                      ? '1px solid rgba(15, 118, 110, 0.32)'
                      : '1px solid rgba(148, 163, 184, 0.16)',
                    background: isSelected
                      ? 'linear-gradient(135deg, rgba(15,118,110,0.08) 0%, rgba(255,255,255,1) 100%)'
                      : '#fff',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      borderColor: 'rgba(15, 118, 110, 0.24)',
                      boxShadow: '0 12px 24px rgba(15, 23, 42, 0.06)',
                    },
                  }}
                >
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={2}
                    justifyContent="space-between"
                    alignItems={{ xs: 'flex-start', sm: 'center' }}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Avatar
                        sx={{
                          bgcolor: isSelected ? 'primary.main' : '#1e293b',
                          width: 46,
                          height: 46,
                          fontWeight: 700,
                        }}
                      >
                        {worker.name.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography fontWeight={700}>{worker.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {worker.role} · {worker.zone}
                        </Typography>
                      </Box>
                    </Stack>

                    <Stack
                      direction={{ xs: 'column', sm: 'row' }}
                      spacing={1}
                      alignItems={{ xs: 'flex-start', sm: 'center' }}
                    >
                      <Chip label={worker.site} size="small" variant="outlined" />
                      <Chip
                        label={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.7 }}>
                            <span>ΜΑΠ</span>
                            {worker.compliant ? (
                              <CheckCircleRoundedIcon sx={{ fontSize: 18, color: '#15803d' }} />
                            ) : (
                              <CancelRoundedIcon sx={{ fontSize: 18, color: '#dc2626' }} />
                            )}
                          </Box>
                        }
                        variant="outlined"
                        size="small"
                        color={worker.compliant ? 'success' : 'error'}
                        sx={{
                          fontWeight: 600,
                          color: worker.compliant ? '#15803d' : '#dc2626',
                          borderColor: worker.compliant ? 'rgba(21,128,61,0.3)' : 'rgba(220,38,38,0.3)',
                          backgroundColor: worker.compliant ? 'rgba(21,128,61,0.06)' : 'rgba(220,38,38,0.06)',
                          '& .MuiChip-label': {
                            display: 'flex',
                            alignItems: 'center',
                          },
                        }}
                      />
                    </Stack>
                  </Stack>
                </Box>
              );
            })
          )}
        </Stack>
      </Stack>
    </Paper>
  );
}

export default WorkersTable;