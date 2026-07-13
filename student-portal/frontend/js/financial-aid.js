// financial-aid.js — fetch and render aid data with dynamic cost calculation

(function () {
  const studentId = sessionStorage.getItem('studentId') || 'CSUB-2024-8847';

  function fmt(n) {
    const val = Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 0 });
    return (n < 0 ? '-$' : '$') + val;
  }

  function renderAwards(awards) {
    const tbody = document.getElementById('awardsTableBody');
    tbody.innerHTML = '';
    awards.forEach(a => {
      const statusClass = a.status === 'Awarded' ? 'badge-green' : 'badge-gray';
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${a.name}</td>
        <td>${a.type}</td>
        <td><strong>${fmt(a.amount)}</strong></td>
        <td><span class="badge ${statusClass}">${a.status}</span></td>
        <td>${a.disbursementDate}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  function renderCostBreakdown(data) {
    const tbody = document.getElementById('costTableBody');
    tbody.innerHTML = '';

    const rows = [
      ['Base Tuition (Flat Rate)', fmt(data.baseTuition)],
    ];

    // Show per-course cost for registered courses
    const addedName  = sessionStorage.getItem('addedCourseName');
    const addedUnits = parseInt(sessionStorage.getItem('addedCourseUnits') || '0', 10);
    if (addedName && addedUnits > 0) {
      rows.push([`${addedName} (${addedUnits} units × ${fmt(data.costPerUnit)})`,
                 fmt(addedUnits * data.costPerUnit)]);
    }

    rows.push(['<strong>Total Estimated Cost</strong>', `<strong>${fmt(data.totalCost)}</strong>`]);
    rows.push(['Total Aid Awarded', fmt(data.totalAid)]);
    rows.push(['<strong>Estimated Balance After Aid</strong>',
               `<strong style="color:${data.netCost <= 0 ? '#2e7d32' : '#c62828'}">${fmt(data.netCost)}</strong>`]);

    rows.forEach(([label, val]) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${label}</td><td class="text-right">${val}</td>`;
      tbody.appendChild(tr);
    });
  }

  fetch(`/api/financial-aid/${studentId}`)
    .then(r => r.json())
    .then(res => {
      if (!res.success) throw new Error(res.message);
      const d = res.data;

      // Show added course notice if applicable
      const addedName  = sessionStorage.getItem('addedCourseName');
      const addedUnits = sessionStorage.getItem('addedCourseUnits');
      if (addedName) {
        document.getElementById('addedCourseName').textContent  = addedName;
        document.getElementById('addedCourseUnits').textContent = addedUnits;
        document.getElementById('addedCourseNote').classList.remove('hidden');
      }

      // Summary boxes
      document.getElementById('totalCostDisplay').textContent = fmt(d.totalCost);
      document.getElementById('totalAidDisplay').textContent  = fmt(d.totalAid);
      document.getElementById('netCostDisplay').textContent   = fmt(d.netCost);

      // Status message
      document.getElementById('statusMessage').textContent = d.statusMessage;

      // Tables
      renderAwards(d.awards);
      renderCostBreakdown(d);

      // Show content
      document.getElementById('loadingState').classList.add('hidden');
      document.getElementById('mainContent').classList.remove('hidden');
    })
    .catch(err => {
      console.error('Failed to load financial aid:', err);
      document.getElementById('loadingState').innerHTML =
        '<div class="alert alert-danger"><span class="alert-icon">&#9888;</span><span>Could not load financial aid data. Please ensure the backend is running.</span></div>';
    });
})();
