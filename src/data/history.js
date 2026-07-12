export const workerHistory = {
  'W-101': {
    complianceTrend: [
      { day: 'Mon', compliance: 78, heartRate: 92, fatigue: 58 },
      { day: 'Tue', compliance: 74, heartRate: 95, fatigue: 62 },
      { day: 'Wed', compliance: 70, heartRate: 99, fatigue: 68 },
      { day: 'Thu', compliance: 76, heartRate: 91, fatigue: 57 },
      { day: 'Fri', compliance: 72, heartRate: 96, fatigue: 65 },
    ],
    violations: [
      { id: 'VH-1', type: 'Missing gloves', date: '2026-07-07', severity: 'high' },
      { id: 'VH-2', type: 'Restricted zone entry', date: '2026-07-08', severity: 'critical' },
    ],
  },
  'W-102': {
    complianceTrend: [
      { day: 'Mon', compliance: 96, heartRate: 78, fatigue: 24 },
      { day: 'Tue', compliance: 94, heartRate: 80, fatigue: 27 },
      { day: 'Wed', compliance: 95, heartRate: 77, fatigue: 25 },
      { day: 'Thu', compliance: 97, heartRate: 76, fatigue: 22 },
      { day: 'Fri', compliance: 95, heartRate: 79, fatigue: 26 },
    ],
    violations: [
      { id: 'VH-3', type: 'No active violations', date: '2026-07-09', severity: 'low' },
    ],
  },
  'W-103': {
    complianceTrend: [
      { day: 'Mon', compliance: 68, heartRate: 88, fatigue: 66 },
      { day: 'Tue', compliance: 64, heartRate: 90, fatigue: 70 },
      { day: 'Wed', compliance: 61, heartRate: 93, fatigue: 74 },
      { day: 'Thu', compliance: 66, heartRate: 89, fatigue: 69 },
      { day: 'Fri', compliance: 64, heartRate: 91, fatigue: 72 },
    ],
    violations: [
      { id: 'VH-4', type: 'Missing safety vest', date: '2026-07-06', severity: 'high' },
      { id: 'VH-5', type: 'Wearable disconnected', date: '2026-07-08', severity: 'low' },
    ],
  },
  'W-104': {
    complianceTrend: [
      { day: 'Mon', compliance: 98, heartRate: 82, fatigue: 20 },
      { day: 'Tue', compliance: 97, heartRate: 81, fatigue: 21 },
      { day: 'Wed', compliance: 99, heartRate: 80, fatigue: 18 },
      { day: 'Thu', compliance: 98, heartRate: 83, fatigue: 22 },
      { day: 'Fri', compliance: 98, heartRate: 82, fatigue: 19 },
    ],
    violations: [
      { id: 'VH-6', type: 'No active violations', date: '2026-07-09', severity: 'low' },
    ],
  },
};