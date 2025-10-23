const form = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const strengthBar = document.getElementById("strengthBar").firstElementChild;
const successMessage = document.getElementById("successMessage");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;

// Eye toggle 👁️
togglePassword.addEventListener("click", () => {
  const type = passwordInput.type === "password" ? "text" : "password";
  passwordInput.type = type;
  togglePassword.textContent = type === "password" ? "👁️" : "🙈";
});

// Real-time validation
nameInput.addEventListener("input", () => validateName());
emailInput.addEventListener("input", () => validateEmail());
passwordInput.addEventListener("input", () => {
  validatePassword();
  updateStrength(passwordInput.value);
});

// Validation functions
function validateName() {
  const value = nameInput.value.trim();
  const errorMsg = nameInput.nextElementSibling;
  const icon = nameInput.parentElement.querySelector(".icon");

  if (value === "") {
    setError(nameInput, errorMsg, icon, "Name cannot be empty");
    return false;
  } else if (value.length < 3) {
    setError(nameInput, errorMsg, icon, "At least 3 characters");
    return false;
  } else {
    setSuccess(nameInput, errorMsg, icon);
    return true;
  }
}

function validateEmail() {
  const value = emailInput.value.trim();
  const errorMsg = emailInput.nextElementSibling;
  const icon = emailInput.parentElement.querySelector(".icon");

  if (value === "") {
    setError(emailInput, errorMsg, icon, "Email required");
    return false;
  } else if (!emailRegex.test(value)) {
    setError(emailInput, errorMsg, icon, "Invalid email format");
    return false;
  } else {
    setSuccess(emailInput, errorMsg, icon);
    return true;
  }
}

function validatePassword() {
  const value = passwordInput.value.trim();
  const errorMsg = passwordInput.parentElement.nextElementSibling;
  const icon = passwordInput.closest(".form-group").querySelector(".icon");

  if (value === "") {
    setError(passwordInput, errorMsg, icon, "Password cannot be empty");
    return false;
  } else if (!passwordRegex.test(value)) {
    setError(passwordInput, errorMsg, icon, "Weak password");
    return false;
  } else {
    setSuccess(passwordInput, errorMsg, icon);
    return true;
  }
}

// Password strength meter
function updateStrength(password) {
  let strength = 0;
  if (password.length >= 6) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[@$!%*?&]/.test(password)) strength++;

  if (strength === 0) {
    strengthBar.style.width = "0";
  } else if (strength <= 2) {
    strengthBar.style.width = "40%";
    strengthBar.style.background = "#ff4d4d";
  } else if (strength === 3) {
    strengthBar.style.width = "70%";
    strengthBar.style.background = "#ffc107";
  } else {
    strengthBar.style.width = "100%";
    strengthBar.style.background = "#4CAF50";
  }
}

// Error and Success
function setError(input, msgEl, iconEl, message) {
  input.classList.add("error");
  input.classList.remove("success");
  msgEl.textContent = message;
  iconEl.textContent = "❌";
}

function setSuccess(input, msgEl, iconEl) {
  input.classList.remove("error");
  input.classList.add("success");
  msgEl.textContent = "";
  iconEl.textContent = "✅";
}

// Submit event
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const validName = validateName();
  const validEmail = validateEmail();
  const validPassword = validatePassword();

  if (validName && validEmail && validPassword) {
    successMessage.textContent = "🎉 Registration Successful!";
    form.reset();
    strengthBar.style.width = "0";
    setTimeout(() => (successMessage.textContent = ""), 2500);
    [nameInput, emailInput, passwordInput].forEach(i => i.classList.remove("success"));
  } else {
    successMessage.textContent = "";
    alert("Please correct all errors before submitting.");
  }
});
