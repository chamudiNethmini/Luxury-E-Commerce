const AUTH_KEY = 'lumiere_users';
const SESSION_KEY = 'lumiere_session';

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(users));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

function setSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({
    name: user.name,
    email: user.email,
    loggedInAt: Date.now()
  }));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function registerUser({ name, email, password }) {
  const users = getUsers();
  const normalizedEmail = email.trim().toLowerCase();

  if (users.some(u => u.email === normalizedEmail)) {
    return { success: false, message: 'An account with this email already exists.' };
  }

  users.push({ name: name.trim(), email: normalizedEmail, password });
  saveUsers(users);
  setSession({ name: name.trim(), email: normalizedEmail });

  return { success: true };
}

function loginUser({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = getUsers().find(u => u.email === normalizedEmail);

  if (!user || user.password !== password) {
    return { success: false, message: 'Invalid email or password.' };
  }

  setSession(user);
  return { success: true };
}

function showError(el, message) {
  el.textContent = message;
  el.classList.remove('hidden');
}

function hideError(el) {
  el.textContent = '';
  el.classList.add('hidden');
}
