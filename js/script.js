// script.js – shared auth & dummy storage for attitude cycle

// ---------- helper: show error (simple alert, but you can style later) ----------
function showError(msg) {
  alert('⚠️ ' + msg); // simple for demo, can be replaced with toast
}

// ---------- register handler ----------
window.handleRegister = function(e) {
  e.preventDefault();
  const name = document.getElementById('name')?.value.trim();
  const email = document.getElementById('email')?.value.trim();
  const pwd = document.getElementById('password')?.value;
  const confirm = document.getElementById('confirm')?.value;

  if (!name || !email || !pwd || !confirm) {
    showError('please fill in all fields');
    return;
  }
  if (pwd !== confirm) {
    showError('passwords do not match');
    return;
  }
  if (pwd.length < 3) {
    showError('password must be at least 3 characters (demo)');
    return;
  }

  // dummy storage — save user to localStorage (array)
  let users = [];
  try {
    users = JSON.parse(localStorage.getItem('attitude_users')) || [];
  } catch (e) { users = []; }

  // check if email already exists (case insensitive)
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    showError('email already registered — try logging in');
    return;
  }

  const newUser = { name, email, password: pwd }; // plain pwd only for demo
  users.push(newUser);
  localStorage.setItem('attitude_users', JSON.stringify(users));

  // auto-login after registration
  localStorage.setItem('attitude_current_user', JSON.stringify({ name, email }));

  // redirect to dashboard
  window.location.href = 'dashboard.html';
};

// ---------- login handler ----------
window.handleLogin = function(e) {
  e.preventDefault();
  const email = document.getElementById('email')?.value.trim();
  const pwd = document.getElementById('password')?.value;

  if (!email || !pwd) {
    showError('enter both email and password');
    return;
  }

  const users = JSON.parse(localStorage.getItem('attitude_users')) || [];
  const matchedUser = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === pwd);

  if (!matchedUser) {
    showError('invalid email or password');
    return;
  }

  // set current user (without password)
  const { name, email: userEmail } = matchedUser;
  localStorage.setItem('attitude_current_user', JSON.stringify({ name, email: userEmail }));

  window.location.href = 'dashboard.html';
};

// ---------- logout (already in dashboard, but we keep a global) ----------
window.logout = function() {
  localStorage.removeItem('attitude_current_user');
  window.location.href = 'login.html';
};

// ---------- on dashboard load (protect) – already inline, but double-check ----------
(function checkAuth() {
  if (window.location.pathname.includes('dashboard.html')) {
    const user = localStorage.getItem('attitude_current_user');
    if (!user) {
      window.location.href = 'login.html';
    }
  }
})();

// (optional) prefill / demo: if no users exist, create a sample for testing
(function seedDemoUser() {
  if (!localStorage.getItem('attitude_users')) {
    const demoUsers = [
      { name: 'Alex', email: 'alex@attitude.co.uk', password: 'demo123' },
      { name: 'Sam', email: 'sam@cycle.com', password: 'hello' }
    ];
    localStorage.setItem('attitude_users', JSON.stringify(demoUsers));
  }
})();