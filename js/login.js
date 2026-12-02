// Task 2: Login form validation.
// Rules: all fields required, valid email format, password at least 6 characters.

const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

function validateEmail() {
  const value = emailInput.value.trim();
  if (value === "") {
    showError(emailInput, "Email is required.");
    return false;
  }
  if (!isValidEmail(value)) {
    showError(emailInput, "Please enter a valid email address.");
    return false;
  }
  showSuccess(emailInput);
  return true;
}

function validatePassword() {
  const value = passwordInput.value;
  if (value === "") {
    showError(passwordInput, "Password is required.");
    return false;
  }
  if (value.length < 6) {
    showError(passwordInput, "Password must be at least 6 characters.");
    return false;
  }
  showSuccess(passwordInput);
  return true;
}

// Re-check a field when the user leaves it.
emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("blur", validatePassword);

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  // Run both checks so every error is shown at once.
  const emailOk = validateEmail();
  const passwordOk = validatePassword();

  if (emailOk && passwordOk) {
    showAlert("Login successful! Redirecting…", "success");
    loginForm.reset();
    // No backend yet: this is where the form would be sent to the server.
  } else {
    showAlert("Please fix the errors below and try again.", "error");
  }
});
