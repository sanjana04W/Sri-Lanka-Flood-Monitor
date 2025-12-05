export function sampleStats() {
  return {
    activeAlerts: 4,
    affectedDistricts: 6,
    trend: {
      labels: ['D-6','D-5','D-4','D-3','D-2','D-1','Today'],
      data: [2,1,3,5,4,2,4]
    }
  };
}

export function sampleIncidents() {
  return [
    { id:1, location:'Kegalle', severity:'High', description:'River overflow in low-lying areas.', time:'2025-11-30 09:12' },
    { id:2, location:'Colombo', severity:'Medium', description:'Flash flooding in suburbs.', time:'2025-11-30 08:05' },
    { id:3, location:'Galle', severity:'Low', description:'Localised ponding on roads.', time:'2025-11-29 18:47' }
  ];
}
