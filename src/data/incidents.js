export const incidents = [
  {
    id: 'IN-1',
    date: '2026-06-28',
    workerId: 'W-101',
    role: 'Ηλεκτρολόγος',
    type: 'Πτώση',
    severity: 'critical',
    conditions: {
      weather: 'βροχή',
      tempC: 24,
      fatigue: 'high',
      ppeOk: false,
      shift: 'πρωί',
    },
  },
  {
    id: 'IN-2',
    date: '2026-07-01',
    workerId: 'W-103',
    role: 'Χειριστής Κλαρκ',
    type: 'Near miss',
    severity: 'high',
    conditions: {
      weather: 'ζέστη',
      tempC: 33,
      fatigue: 'medium',
      ppeOk: false,
      shift: 'μεσημέρι',
    },
  },
];