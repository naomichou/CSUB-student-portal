// escalation.js — populate agent brief from sessionStorage

(function () {
  // Generate case reference: CASE-YYYYMMDD-8847
  const today = new Date();
  const dateStr = today.getFullYear().toString() +
    String(today.getMonth() + 1).padStart(2, '0') +
    String(today.getDate()).padStart(2, '0');
  const caseRef = `CASE-${dateStr}-8847`;

  document.getElementById('caseRef').textContent  = caseRef;
  document.getElementById('briefCase').textContent = caseRef;

  // Populate from sessionStorage
  const addedCourseName  = sessionStorage.getItem('addedCourseName') || 'No course added this session';
  const addedCourseUnits = sessionStorage.getItem('addedCourseUnits') || '0';
  const studentId        = sessionStorage.getItem('studentId') || 'CSUB-2024-8847';

  document.getElementById('briefId').textContent = studentId;
  document.getElementById('briefCourse').textContent =
    `${addedCourseName} (${addedCourseUnits} units)`;

  // Calculate estimated cost: $3,084 base + (units × $294)
  const units    = parseInt(addedCourseUnits, 10) || 0;
  const total    = 3084 + (units * 294);
  const totalFmt = '$' + total.toLocaleString('en-US');
  document.getElementById('briefCost').textContent = `${totalFmt} (includes newly registered course)`;
})();
