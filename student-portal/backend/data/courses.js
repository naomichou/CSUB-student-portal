// CSUB Political Science course catalog — available for registration
// Excludes courses Sofia is already enrolled in

const catalog = [
  {
    id: 'POLS4450',
    code: 'POLS 4450',
    title: 'Constitutional Law',
    units: 3,
    instructor: 'Prof. Linda Chen',
    schedule: 'Mon/Wed 1:00–2:15 PM',
    room: 'Walter Stiern Library 220',
    seatsAvailable: 8,
    seatsTotal: 30,
    costPerUnit: 294,
    description: 'Analysis of landmark Supreme Court decisions shaping constitutional interpretation, civil liberties, and federalism.',
    prerequisites: 'POLS 3410',
    department: 'Political Science'
  },
  {
    id: 'POLS4210',
    code: 'POLS 4210',
    title: 'International Relations',
    units: 3,
    instructor: 'Dr. Samuel Okonkwo',
    schedule: 'Tue/Thu 9:30–10:45 AM',
    room: 'Business Administration 115',
    seatsAvailable: 14,
    seatsTotal: 35,
    costPerUnit: 294,
    description: 'Survey of global political systems, diplomacy, international organizations, and foreign policy analysis.',
    prerequisites: 'POLS 3200',
    department: 'Political Science'
  },
  {
    id: 'POLS4320',
    code: 'POLS 4320',
    title: 'Public Policy Analysis',
    units: 3,
    instructor: 'Dr. Rosa Gutierrez',
    schedule: 'Fri 9:00 AM–11:45 AM',
    room: 'Humanities 310',
    seatsAvailable: 5,
    seatsTotal: 25,
    costPerUnit: 294,
    description: 'Frameworks for analyzing domestic public policy across health, education, immigration, and environmental sectors.',
    prerequisites: 'POLS 3200',
    department: 'Political Science'
  },
  {
    id: 'CHLS3150',
    code: 'CHLS 3150',
    title: 'Latinos in the Political System',
    units: 3,
    instructor: 'Prof. Diego Morales',
    schedule: 'Mon/Wed/Fri 11:00–11:50 AM',
    room: 'Science III 210',
    seatsAvailable: 18,
    seatsTotal: 30,
    costPerUnit: 294,
    description: 'Examines the political incorporation, civic participation, and legislative representation of Latino communities in the U.S.',
    prerequisites: 'None',
    department: 'Chicano & Latin American Studies'
  },
  {
    id: 'POLS4100',
    code: 'POLS 4100',
    title: 'Political Research Methods',
    units: 3,
    instructor: 'Dr. Kevin Walsh',
    schedule: 'Tue/Thu 1:00–2:15 PM',
    room: 'Business Administration 305',
    seatsAvailable: 11,
    seatsTotal: 28,
    costPerUnit: 294,
    description: 'Quantitative and qualitative research methodologies applied to political science inquiry.',
    prerequisites: 'POLS 3200',
    department: 'Political Science'
  }
];

module.exports = { catalog };
