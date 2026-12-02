// Shared validation helpers used by login.js and register.js.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isValidEmail(value) {
  return EMAIL_PATTERN.test(value);
}

// Show an error message under a field and mark the input red.
function showError(input, message) {
  const error = document.querySelector(`.error[data-for="${input.id}"]`);
  input.classList.add("border-red-500", "bg-red-50");
  input.classList.remove("border-gray-300", "border-green-500");
  input.setAttribute("aria-invalid", "true");
  if (error) {
    error.textContent = message;
    error.classList.remove("hidden");
  }
}

// Clear the error and mark the input green.
function showSuccess(input) {
  const error = document.querySelector(`.error[data-for="${input.id}"]`);
  input.classList.remove("border-red-500", "bg-red-50", "border-gray-300");
  input.classList.add("border-green-500");
  input.removeAttribute("aria-invalid");
  if (error) {
    error.textContent = "";
    error.classList.add("hidden");
  }
}

// Show a banner at the top of the form. type: "success" | "error"
function showAlert(message, type) {
  const alert = document.getElementById("formAlert");
  if (!alert) return;
  alert.textContent = message;
  alert.classList.remove("hidden", "bg-green-50", "text-green-700", "bg-red-50", "text-red-700");
  alert.classList.add(
    ...(type === "success" ? ["bg-green-50", "text-green-700"] : ["bg-red-50", "text-red-700"])
  );
}

// Wire up every "Show / Hide" password button on the page.
document.querySelectorAll("[data-toggle]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.toggle);
    const hidden = input.type === "password";
    input.type = hidden ? "text" : "password";
    btn.textContent = hidden ? "Hide" : "Show";
  });
});
