const express = require('express');
const router  = express.Router();
const { catalog }      = require('../data/courses');
const { student, sessionState } = require('../data/students');

// GET /api/courses — return catalog excluding already-registered courses
router.get('/', (req, res) => {
  const registeredIds = sessionState.registeredCourses.map(c => c.id);
  const available = catalog.filter(c => !registeredIds.includes(c.id));

  res.json({
    success: true,
    data: available,
    message: `${available.length} course(s) available`
  });
});

// POST /api/courses/register — add course to in-memory record
router.post('/register', (req, res) => {
  const { courseId } = req.body;

  if (!courseId) {
    return res.status(400).json({ success: false, data: null, message: 'courseId is required' });
  }

  // Check not already registered
  const alreadyRegistered = sessionState.registeredCourses.find(c => c.id === courseId);
  if (alreadyRegistered) {
    return res.status(409).json({ success: false, data: null, message: 'Already registered for this course' });
  }

  // Find course in catalog
  const course = catalog.find(c => c.id === courseId);
  if (!course) {
    return res.status(404).json({ success: false, data: null, message: 'Course not found' });
  }

  // Add to registered courses
  sessionState.registeredCourses.push(course);

  res.json({
    success: true,
    data: {
      addedCourse: course,
      allCourses: sessionState.registeredCourses,
      creditsThisSemester: sessionState.registeredCourses.reduce((s, c) => s + c.units, 0)
    },
    message: `Successfully registered for ${course.code} — ${course.title}`
  });
});

module.exports = router;
