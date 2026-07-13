// dashboard.js — fetch and render Sofia's student record

(function () {
  const studentId = sessionStorage.getItem('studentId') || 'CSUB-2024-8847';

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function setHref(id, val) {
    const el = document.getElementById(id);
    if (el) { el.textContent = val; el.href = `mailto:${val}`; }
  }

  function renderCourses(courses) {
    const tbody  = document.getElementById('coursesTableBody');
    const addedId = sessionStorage.getItem('addedCourseId');
    tbody.innerHTML = '';

    courses.forEach(c => {
      const tr = document.createElement('tr');
      if (c.id === addedId) tr.className = 'new-course-row';
      tr.innerHTML = `
        <td><span class="badge badge-navy">${c.code}</span></td>
        <td>${c.title}${c.id === addedId ? ' <span class="badge badge-gold" style="margin-left:0.4rem">New</span>' : ''}</td>
        <td>${c.units}</td>
        <td>${c.instructor}</td>
        <td>${c.schedule}</td>
        <td>${c.room}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  fetch(`/api/student/${studentId}`)
    .then(r => r.json())
    .then(res => {
      if (!res.success) throw new Error(res.message);
      const d = res.data;

      // Populate profile
      setText('studentName', d.fullName);
      setText('studentMeta', `${d.year} — ${d.major} — ${d.id}`);
      setText('studentYear', d.year);
      setText('studentStatus', d.status);
      setText('gradDate', d.expectedGraduation);
      document.getElementById('avatarInitials').textContent =
        d.firstName[0] + d.lastName[0];

      // Stats
      setText('gpa', d.gpa);
      setText('totalCredits', d.totalCredits);
      setText('semesterUnits', d.creditsThisSemester);
      setText('courseCount', d.courses.length);

      // Advisor
      setText('advisorName', d.advisor);
      setHref('advisorEmail', d.advisorEmail);

      // Courses table
      renderCourses(d.courses);

      // Show success banner if coming back from registration
      const added = sessionStorage.getItem('addedCourseName');
      if (added) {
        const alertEl  = document.getElementById('newCourseAlert');
        const alertMsg = document.getElementById('newCourseAlertMsg');
        alertMsg.textContent = `You have been successfully registered for ${added}.`;
        alertEl.classList.remove('hidden');
        sessionStorage.removeItem('addedCourseName'); // clear so it doesn't show again on reload
      }

      // Show main content
      document.getElementById('loadingState').classList.add('hidden');
      document.getElementById('mainContent').classList.remove('hidden');
    })
    .catch(err => {
      console.error('Failed to load student record:', err);
      document.getElementById('loadingState').innerHTML =
        '<div class="alert alert-danger"><span class="alert-icon">&#9888;</span><span>Could not load student record. Please ensure the backend is running.</span></div>';
    });
})();
