// Mock financial aid data for Sofia Reyes
// status: "pending_review" always triggers the escalation path

const { sessionState } = require('./students');

const BASE_TUITION    = 3084;  // CSUB flat rate per semester
const COST_PER_UNIT   = 294;   // per additional unit

const aidPackage = {
  studentId: 'CSUB-2024-8847',
  academicYear: '2024–2025',
  semester: 'Fall 2024',

  // Aid awards
  awards: [
    {
      name: 'Federal Pell Grant',
      type: 'Grant',
      amount: 3697,   // semester share of $7,395/year
      status: 'Awarded',
      disbursementDate: 'Oct 1, 2024'
    },
    {
      name: 'Cal Grant B',
      type: 'State Grant',
      amount: 824,    // semester share of $1,648/year
      status: 'Awarded',
      disbursementDate: 'Oct 1, 2024'
    },
    {
      name: 'CSUB First Generation Scholarship',
      type: 'Institutional Scholarship',
      amount: 500,
      status: 'Awarded',
      disbursementDate: 'Sep 15, 2024'
    },
    {
      name: 'Federal Work-Study',
      type: 'Work-Study',
      amount: 1500,
      status: 'Available — Not Yet Earned',
      disbursementDate: 'Ongoing'
    }
  ],

  // Overall status — drives the escalation path
  status: 'pending_review',
  available: false,
  statusMessage: 'Your financial aid package is currently under review. Disbursement status is not available at this time. Please contact the Financial Aid office for assistance.',

  // Cost calculation is dynamic — factors in any added courses
  get totalCost() {
    const addedUnits = sessionState.registeredCourses
      .filter(c => !['POLS3200','POLS3410','ENGL3010','HIST2200'].includes(c.id))
      .reduce((sum, c) => sum + c.units, 0);
    return BASE_TUITION + (addedUnits * COST_PER_UNIT);
  },

  get totalAid() {
    return this.awards
      .filter(a => a.status === 'Awarded')
      .reduce((sum, a) => sum + a.amount, 0);
  },

  get netCost() {
    return this.totalCost - this.totalAid;
  },

  baseTuition: BASE_TUITION,
  costPerUnit: COST_PER_UNIT
};

module.exports = { aidPackage };
