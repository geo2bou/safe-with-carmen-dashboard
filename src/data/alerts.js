export const alerts = [
  {
    id: 'AL-1',
    workerId: 'W-101',
    type: 'proximity',
    severity: 'critical',
    message: 'Είσοδος σε ζώνη μηχανήματος',
    time: '09:34',
    acknowledged: false,
  },
  {
    id: 'AL-2',
    workerId: 'W-101',
    type: 'ppe_violation',
    severity: 'high',
    message: 'Λείπουν γάντια',
    time: '09:32',
    acknowledged: false,
  },
  {
    id: 'AL-3',
    workerId: 'W-103',
    type: 'device',
    severity: 'low',
    message: 'Ασταθής σύνδεση wearable',
    time: '09:28',
    acknowledged: true,
  },
];