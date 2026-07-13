// register.js — course catalog fetch, card selection, and registration

let selectedCourse = null;

function formatCurrency(n) {
  return '$' + n.toLocaleString('en-US');
}

function renderCourses(courses) {
  const grid = document.getElementById('courseGrid');
  grid.innerHTML = '';

  courses.forEach(course => {
    const seatsClass = course.seatsAvailable <= 5 ? 'seats-low' : '';
    const card = document.createElement('div');
    card.className = 'course-card';
    card.dataset.id = course.id;
    card.innerHTML = `
      <div class="course-card-code">${course.code}</div>
      <div class="course-card-title">${course.title}</div>
      <div class="course-card-desc">${course.description}</div>
      <div class="course-card-meta">
        <span>Instructor</span><span>${course.instructor}</span>
        <span>Schedule</span><span>${course.schedule}</span>
        <span>Room</span><span>${course.room}</span>
        <span>Units</span><span>${course.units}</span>
        <span>Cost</span><span>${formatCurrency(course.units * course.costPerUnit)}</span>
        <span>Prerequisites</span><span>${course.prerequisites}</span>
        <span>Seats</span><span class="${seatsClass}">${course.seatsAvailable} / ${course.seatsTotal} available</span>
      </div>
    `;
    card.addEventListener('click', () => selectCourse(course, card));
    grid.appendChild(card);
  });

  document.getElementById('loadingState').classList.add('hidden');
  grid.classList.remove('hidden');

  if (courses.length === 0) {
    document.getElementById('emptyState').classList.remove('hidden');
    grid.classList.add('hidden');
  }
}

function selectCourse(course, cardEl) {
  // Deselect previous
  document.querySelectorAll('.course-card').forEach(c => c.classList.remove('selected'));
  cardEl.classList.add('selected');
  selectedCourse = course;

  // Update confirm bar
  document.getElementById('selectedCourseName').textContent = `${course.code} — ${course.title}`;
  document.getElementById('selectedUnits').textContent = course.units;
  document.getElementById('selectedCost').textContent = formatCurrency(course.units * course.costPerUnit);
  document.getElementById('confirmBar').classList.remove('hidden');
}

function confirmRegistration() {
  if (!selectedCourse) return;

  const btn = document.getElementById('confirmBtn');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> Registering...';

  const studentId = sessionStorage.getItem('studentId') || 'CSUB-2024-8847';

  fetch('/api/courses/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ studentId, courseId: selectedCourse.id })
  })
  .then(r => r.json())
  .then(res => {
    if (res.success) {
      // Store added course info for dashboard and financial aid pages
      sessionStorage.setItem('addedCourseId',   res.data.addedCourse.id);
      sessionStorage.setItem('addedCourseName', `${res.data.addedCourse.code} — ${res.data.addedCourse.title}`);
      sessionStorage.setItem('addedCourseUnits', res.data.addedCourse.units);

      // Show success banner
      document.getElementById('successMsg').textContent = res.message;
      document.getElementById('successBanner').classList.remove('hidden');

      // Hide confirm bar and course grid
      document.getElementById('confirmBar').classList.add('hidden');
      document.getElementById('courseGrid').classList.add('hidden');

      // Auto-redirect to dashboard after 2s
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 2000);
    }
  })
  .catch(err => {
    console.error('Registration error:', err);
    btn.disabled = false;
    btn.textContent = 'Confirm Registration';
  });
}

// Load courses on page load
(function () {
  fetch('/api/courses')
    .then(r => r.json())
    .then(res => {
      if (res.success) renderCourses(res.data);
    })
    .catch(err => {
      console.error('Failed to load courses:', err);
      document.getElementById('loadingState').innerHTML =
        '<div class="alert alert-danger"><span class="alert-icon">&#9888;</span><span>Could not load course catalog. Please ensure the backend is running.</span></div>';
    });
})();
