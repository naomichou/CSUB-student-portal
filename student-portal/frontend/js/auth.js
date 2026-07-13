// auth.js — cosmetic login and password reset (always succeeds)

function showAlert(id, type, msg) {
  const el = document.getElementById(id);
  el.className = `alert alert-${type}`;
  el.innerHTML = `<span class="alert-icon">${type === 'success' ? '&#10003;' : '&#9888;'}</span><span>${msg}</span>`;
  el.classList.remove('hidden');
}

function doLogin() {
  const btn = document.getElementById('loginBtn');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> Signing in...';

  fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email:    document.getElementById('email').value,
      password: document.getElementById('password').value
    })
  })
  .then(r => r.json())
  .then(res => {
    if (res.success) {
      sessionStorage.setItem('studentId', res.data.studentId);
      showAlert('loginAlert', 'success', 'Login successful. Redirecting...');
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 900);
    }
  })
  .catch(() => {
    // Even on network error, proceed for demo
    sessionStorage.setItem('studentId', 'CSUB-2024-8847');
    window.location.href = 'dashboard.html';
  });
}

function doReset() {
  const email = document.getElementById('resetEmail').value || 'sofia.reyes@csub.edu';
  const btn   = document.querySelector('#resetPanel button.btn-primary');
  btn.disabled = true;
  btn.textContent = 'Sending...';

  fetch('/api/auth/reset-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  })
  .then(r => r.json())
  .then(res => {
    const alertEl = document.getElementById('resetAlert');
    alertEl.className = 'alert alert-success';
    alertEl.innerHTML = `<span class="alert-icon">&#9993;</span><span>${res.message}</span>`;
    alertEl.classList.remove('hidden');
    btn.disabled  = false;
    btn.textContent = 'Send Reset Link';
  })
  .catch(() => {
    const alertEl = document.getElementById('resetAlert');
    alertEl.className = 'alert alert-success';
    alertEl.innerHTML = '<span class="alert-icon">&#9993;</span><span>A password reset link has been sent to sofia.reyes@csub.edu</span>';
    alertEl.classList.remove('hidden');
    btn.disabled = false;
    btn.textContent = 'Send Reset Link';
  });
}

function showReset() {
  document.getElementById('resetPanel').classList.remove('hidden');
  document.getElementById('forgotToggle').style.display = 'none';
}

function hideReset() {
  document.getElementById('resetPanel').classList.add('hidden');
  document.getElementById('forgotToggle').style.display = 'block';
  document.getElementById('resetAlert').classList.add('hidden');
}

document.getElementById('forgotToggle').addEventListener('click', showReset);

// Allow Enter key to submit login
document.addEventListener('keydown', e => {
  if (e.key === 'Enter') doLogin();
});
