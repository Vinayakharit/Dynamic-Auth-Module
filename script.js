const form = document.getElementById("auth-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm-password");
const submitBtn = document.getElementById("submit-btn");
const strengthBar = document.getElementById("strength-bar");
const strengthLabel = document.getElementById("strength-label");
function showValid(name) {
  document.getElementById("group-" + name).className = "form-group valid";
  document.getElementById("helper-" + name).textContent = "";
}
function showError(name, message) {
  document.getElementById("group-" + name).className = "form-group invalid";
  document.getElementById("helper-" + name).textContent = message;
}
function clearState(name) {
  document.getElementById("group-" + name).className = "form-group";
  document.getElementById("helper-" + name).textContent = "";
}
function checkEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(email)) return "Please enter a valid email address";
  return "";
}
function checkPassword(password) {
  if (password.length < 8) return "Needs at least 8 characters";
  if (!/[A-Z]/.test(password)) return "Needs 1 uppercase letter";
  if (!/[a-z]/.test(password)) return "Needs 1 lowercase letter";
  if (!/[0-9]/.test(password)) return "Needs 1 number";
  if (!/[^A-Za-z0-9]/.test(password)) return "Needs 1 special character";
  return "";
}
function updateStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const labels = ["", "Weak", "Fair", "Good", "Strong"];
  const colors = ["transparent", "#ef4444", "#f59e0b", "#3b82f6", "#10b981"];

  if (password === "") score = 0;
  else if (score === 0) score = 1; 
  strengthBar.style.width = score * 25 + "%";
  strengthBar.style.backgroundColor = colors[score];
  strengthLabel.textContent = labels[score];
  strengthLabel.style.color = colors[score];
}

function validateEmail() {
  const email = emailInput.value.trim();
  if (email === "") { clearState("email"); return false; }
  const error = checkEmail(email);
  if (error) { showError("email", error); return false; }
  showValid("email");
  return true;
}

function validatePassword() {
  const password = passwordInput.value;
  updateStrength(password);
  if (password === "") { clearState("password"); return false; }
  const error = checkPassword(password);
  if (error) { showError("password", error); return false; }
  showValid("password");
  return true;
}
function validateConfirm() {
  const confirm = confirmInput.value;
  if (confirm === "") { clearState("confirm"); return false; }
  if (confirm !== passwordInput.value) { showError("confirm", "Passwords do not match"); return false; }
  showValid("confirm");
  return true;
}
function updateButton() {
  const allValid = validateEmail() && validatePassword() && validateConfirm();
  submitBtn.disabled = !allValid;
}
emailInput.addEventListener("input", function () {
  validateEmail();
  updateButton();
});

passwordInput.addEventListener("input", function () {
  validatePassword();
  if (confirmInput.value !== "") validateConfirm();
  updateButton();
});

confirmInput.addEventListener("input", function () {
  validateConfirm();
  updateButton();
});
form.addEventListener("submit", function (event) {
  event.preventDefault(); 
  submitBtn.classList.add("loading");
  submitBtn.disabled = true;
  setTimeout(function () {
    form.classList.add("submitted");
  }, 500);
});
