import { useEffect, useMemo, useState } from 'react';
import { Box, Grid, Stack, Typography, Chip } from '@mui/material';
import { workers as workersData } from '../data/workers';
import { alerts as alertsSeed } from '../data/alerts';
import KpiCards from '../components/dashboard/KpiCards';
import WorkersTable from '../components/dashboard/WorkersTable';
import WorkerDetailsCard from '../components/dashboard/WorkerDetailsCard';
import AlertsPanel from '../components/dashboard/AlertsPanel';

function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSite, setSelectedSite] = useState('all');
  const [selectedWorker, setSelectedWorker] = useState(workersData[0]);
  const [alerts, setAlerts] = useState(alertsSeed);

  const filteredWorkers = useMemo(() => {
    return workersData.filter((worker) => {
      const matchesSearch =
        worker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        worker.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        worker.zone.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesSite =
        selectedSite === 'all' || worker.site === selectedSite;

      return matchesSearch && matchesSite;
    });
  }, [searchTerm, selectedSite]);

  useEffect(() => {
    if (!filteredWorkers.length) {
      setSelectedWorker(null);
      return;
    }

    const stillExists = filteredWorkers.find((worker) => worker.id === selectedWorker?.id);

    if (!stillExists) {
      setSelectedWorker(filteredWorkers[0]);
    }
  }, [filteredWorkers, selectedWorker]);

  const handleAcknowledgeAlert = (alertId) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === alertId
            ? { ...alert, acknowledged: !alert.acknowledged }
            : alert
      )
    );
  };

  const stats = [
    {
      key: 'workers',
      label: 'Εργαζόμενοι στο πεδίο',
      value: workersData.length,
      helper: '',
    },
    {
      key: 'compliance',
      label: 'Συμμόρφωση ΜΑΠ',
      value: `${Math.round(
        (workersData.filter((w) => w.compliant).length / workersData.length) * 100
      )}%`,
      helper: '',
    },
    {
      key: 'alerts',
      label: 'Ενεργές ειδοποιήσεις',
      value: alerts.filter((a) => !a.acknowledged).length,
      helper: '',
    },
    {
      key: 'critical',
      label: 'Critical',
      value: alerts.filter((a) => a.severity === 'critical' && !a.acknowledged).length,
      helper: '',
    },
  ];

  return (
    <Stack spacing={3.5}>

      <KpiCards stats={stats} />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, xl: 7 }}>
          <WorkersTable
            workers={filteredWorkers}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedSite={selectedSite}
            onSiteChange={setSelectedSite}
            selectedWorkerId={selectedWorker?.id}
            onSelectWorker={setSelectedWorker}
          />
        </Grid>

        <Grid size={{ xs: 12, xl: 5 }}>
          <WorkerDetailsCard worker={selectedWorker} />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <AlertsPanel
            alerts={alerts}
            workers={workersData}
            onToggleAcknowledge={handleAcknowledgeAlert}
          />
        </Grid>
      </Grid>
    </Stack>
  );
}

export default DashboardPage;