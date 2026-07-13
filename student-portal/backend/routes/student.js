const express = require('express');
const router  = express.Router();
const { student } = require('../data/students');

// GET /api/student/:id — returns mock Sofia record with current courses
router.get('/:id', (req, res) => {
  const courses = student.courses;
  const totalUnits = courses.reduce((sum, c) => sum + c.units, 0);

  res.json({
    success: true,
    data: {
      id:                  student.id,
      firstName:           student.firstName,
      lastName:            student.lastName,
      fullName:            student.fullName,
      email:               student.email,
      major:               student.major,
      minor:               student.minor,
      year:                student.year,
      academicYear:        student.academicYear,
      gpa:                 student.gpa,
      totalCredits:        student.totalCredits,
      creditsThisSemester: totalUnits,
      status:              student.status,
      firstGeneration:     student.firstGeneration,
      advisor:             student.advisor,
      advisorEmail:        student.advisorEmail,
      expectedGraduation:  student.expectedGraduation,
      courses:             courses
    },
    message: 'Student record retrieved'
  });
});

module.exports = router;
