// Mock student record for Sofia Reyes — CSUB Political Science Junior

// In-memory mutable state for the demo session
const sessionState = {
  registeredCourses: [
    {
      id: 'POLS3200',
      code: 'POLS 3200',
      title: 'Introduction to Political Theory',
      units: 3,
      instructor: 'Dr. Maria Valdez',
      schedule: 'Mon/Wed 9:00–10:15 AM',
      room: 'Walter Stiern Library 114',
      costPerUnit: 294
    },
    {
      id: 'POLS3410',
      code: 'POLS 3410',
      title: 'American Government & Politics',
      units: 3,
      instructor: 'Prof. James Carter',
      schedule: 'Tue/Thu 11:00 AM–12:15 PM',
      room: 'Business Administration 201',
      costPerUnit: 294
    },
    {
      id: 'ENGL3010',
      code: 'ENGL 3010',
      title: 'Advanced Composition & Rhetoric',
      units: 3,
      instructor: 'Dr. Angela Torres',
      schedule: 'Mon/Wed/Fri 10:00–10:50 AM',
      room: 'Humanities 206',
      costPerUnit: 294
    },
    {
      id: 'HIST2200',
      code: 'HIST 2200',
      title: 'United States History Since 1865',
      units: 3,
      instructor: 'Prof. Robert Kim',
      schedule: 'Tue/Thu 2:00–3:15 PM',
      room: 'Science III 105',
      costPerUnit: 294
    }
  ]
};

const student = {
  id: 'CSUB-2024-8847',
  firstName: 'Sofia',
  lastName: 'Reyes',
  fullName: 'Sofia Reyes',
  email: 'sofia.reyes@csub.edu',
  major: 'Political Science (B.A.)',
  minor: 'Chicano & Latin American Studies',
  year: 'Junior',
  academicYear: '2026–2027',
  enrollmentTerm: 'Fall 2026',
  gpa: '3.42',
  totalCredits: 68,
  creditsThisSemester: 12,
  status: 'Active',
  firstGeneration: true,
  advisor: 'Dr. Maria Valdez',
  advisorEmail: 'mvaldez@csub.edu',
  phone: '(661) 555-2847',
  address: '9001 Stockdale Hwy, Bakersfield, CA 93311',
  expectedGraduation: 'May 2027',
  get courses() { return sessionState.registeredCourses; }
};

module.exports = { student, sessionState };
