// Task 3: Registration page – renders blood group options and validates the form.

const BLOOD_GROUPS = ["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−"];

// Render blood group "chips" (styled radio buttons).
const bloodGroupBox = document.getElementById("bloodGroup");
bloodGroupBox.innerHTML = BLOOD_GROUPS.map(
  (group) => `
    <label class="cursor-pointer">
      <input type="radio" name="bloodGroup" value="${group}" class="peer sr-only" />
      <span class="block rounded-lg border border-gray-300 py-2 text-center font-semibold text-gray-700 transition
                   hover:border-brand-400 hover:bg-brand-50
                   peer-checked:border-brand-600 peer-checked:bg-brand-600 peer-checked:text-white
                   peer-focus-visible:ring-2 peer-focus-visible:ring-brand-300">${group}</span>
    </label>`
).join("");

const registerForm = document.getElementById("registerForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

function validateFullName() {
  const value = fullName.value.trim();
  if (value === "") return showError(fullName, "Full name is required."), false;
  if (!/^[A-Za-z][A-Za-z .'-]{1,}$/.test(value))
    return showError(fullName, "Please enter a valid name (letters only)."), false;
  showSuccess(fullName);
  return true;
}

function validateEmail() {
  const value = email.value.trim();
  if (value === "") return showError(email, "Email is required."), false;
  if (!isValidEmail(value)) return showError(email, "Please enter a valid email address."), false;
  showSuccess(email);
  return true;
}

function validatePhone() {
  const value = phone.value.trim();
  if (value === "") return showError(phone, "Phone number is required."), false;
  if (!/^[6-9]\d{9}$/.test(value))
    return showError(phone, "Enter a valid 10-digit mobile number."), false;
  showSuccess(phone);
  return true;
}

function validateBloodGroup() {
  const error = document.querySelector('.error[data-for="bloodGroup"]');
  const selected = registerForm.querySelector('input[name="bloodGroup"]:checked');
  if (!selected) {
    error.textContent = "Please select your blood group.";
    error.classList.remove("hidden");
    return false;
  }
  error.classList.add("hidden");
  return true;
}

function validatePassword() {
  const value = password.value;
  if (value === "") return showError(password, "Password is required."), false;
  if (value.length < 6) return showError(password, "Password must be at least 6 characters."), false;
  showSuccess(password);
  return true;
}

function validateConfirmPassword() {
  const value = confirmPassword.value;
  if (value === "") return showError(confirmPassword, "Please confirm your password."), false;
  if (value !== password.value) return showError(confirmPassword, "Passwords do not match."), false;
  showSuccess(confirmPassword);
  return true;
}

// Allow digits only in the phone field.
phone.addEventListener("input", () => {
  phone.value = phone.value.replace(/\D/g, "");
});

fullName.addEventListener("blur", validateFullName);
email.addEventListener("blur", validateEmail);
phone.addEventListener("blur", validatePhone);
password.addEventListener("blur", validatePassword);
confirmPassword.addEventListener("blur", validateConfirmPassword);
bloodGroupBox.addEventListener("change", validateBloodGroup);

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const results = [
    validateFullName(),
    validateEmail(),
    validatePhone(),
    validateBloodGroup(),
    validatePassword(),
    validateConfirmPassword(),
  ];

  if (results.every(Boolean)) {
    showAlert("Registration successful! You can now log in.", "success");
    registerForm.reset();
    registerForm.querySelectorAll("input").forEach((i) => i.classList.remove("border-green-500"));
  } else {
    showAlert("Please fix the errors below and try again.", "error");
  }
});
