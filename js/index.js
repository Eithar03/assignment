// Declare main variables once
var regForm, loginForm, logoutBtn, regMsg, loginMsg, welcomeMsg;

document.addEventListener("DOMContentLoaded", function() {
  // Assign elements
  regForm = document.getElementById("registerForm");
  loginForm = document.getElementById("loginForm");
  logoutBtn = document.getElementById("logoutBtn");
  regMsg = document.getElementById("regMsg");
  loginMsg = document.getElementById("loginMsg");
  welcomeMsg = document.getElementById("welcomeMsg");

  // Call init functions based on the page
  if (regForm) setupRegistration();
  if (loginForm) setupLogin();
  if (logoutBtn) setupHome();
});

// Registration setup
function setupRegistration() {
  regForm.addEventListener("submit", handleRegistration);
}

// Registration handler
function handleRegistration(e) {
  e.preventDefault();
  var name = document.getElementById("regName").value.trim();
  var email = document.getElementById("regEmail").value.trim();
  var password = document.getElementById("regPassword").value.trim();

  var users = JSON.parse(localStorage.getItem("users")) || [];

  if (!validateEmail(email)) {
    regMsg.textContent = "Invalid email format.";
    return;
  }

  if (findUserByEmail(email, users)) {
    regMsg.textContent = "Email already registered.";
    return;
  }

  users.push({ name: name, email: email, password: password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful! Redirecting to login...");
  window.location.href = "login.html";
}

// Login setup
function setupLogin() {
  loginForm.addEventListener("submit", handleLogin);
}

// Login handler
function handleLogin(e) {
  e.preventDefault();
  var email = document.getElementById("loginEmail").value.trim();
  var password = document.getElementById("loginPassword").value.trim();

  var users = JSON.parse(localStorage.getItem("users")) || [];
  var user = findUserByEmailAndPassword(email, password, users);

  if (!user) {
    loginMsg.textContent = "Incorrect email or password.";
    return;
  }

  localStorage.setItem("loggedUser", JSON.stringify(user));
  window.location.href = "home.html";
}

// Home setup
function setupHome() {
  var user = JSON.parse(localStorage.getItem("loggedUser"));
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  welcomeMsg.textContent = "Welcome, " + user.name + "!";
  logoutBtn.addEventListener("click", handleLogout);
}

// Logout handler
function handleLogout() {
  localStorage.removeItem("loggedUser");
  window.location.href = "login.html";
}

// Utility functions
function validateEmail(email) {
  var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function findUserByEmail(email, users) {
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) return users[i];
  }
  return null;
}

function findUserByEmailAndPassword(email, password, users) {
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) return users[i];
  }
  return null;
}
