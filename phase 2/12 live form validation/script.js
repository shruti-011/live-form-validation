// ================= GET FORM ELEMENTS =================
const form = document.getElementById("signup-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");
const confirmPassInput = document.getElementById("confirm-password");
const submitBtn = document.querySelector("button");

// ================= ERROR ELEMENTS =================
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const passError = document.getElementById("password-error");
const confirmPassError = document.getElementById("confirm-password-error");


// ================= NAME VALIDATION =================
function validateName() {

  const nameValue = nameInput.value.trim();
  const namePattern = /^[A-Za-z ]+$/;

  if (nameValue === "") {
    nameError.textContent = "";
    nameInput.classList.remove("invalid");
    nameInput.classList.remove("valid");
    return false;
  }

  if (nameValue.length < 3) {
    showError(nameInput, nameError, "Name must be at least 3 characters");
    return false;
  }

  if (!namePattern.test(nameValue)) {
    showError(nameInput, nameError, "Name should contain only letters");
    return false;
  }

  showSuccess(nameInput, nameError);
  return true;
}


// ================= EMAIL VALIDATION =================
function validateEmail() {

  const emailValue = emailInput.value.trim().toLowerCase();

  if (emailValue === "") {
    emailError.textContent = "";
    emailInput.classList.remove("invalid");
    emailInput.classList.remove("valid");
    return false;
  }

  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!pattern.test(emailValue)) {
    showError(emailInput, emailError, "Enter a valid email address");
    return false;
  }

  showSuccess(emailInput, emailError);
  return true;
}


// ================= PASSWORD VALIDATION =================
function validatePassword() {

  const password = passInput.value;

  if (password === "") {
    passError.textContent = "";
    passInput.classList.remove("invalid");
    passInput.classList.remove("valid");
    return false;
  }

  // user typing stage (no error until 6 chars)
  if (password.length < 6) {
    passError.textContent = "";
    passInput.classList.remove("invalid");
    return false;
  }

  const strongPassword =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;

  if (!strongPassword.test(password)) {
    showError(
      passInput,
      passError,
      "Password must contain uppercase, number & symbol"
    );
    return false;
  }

  showSuccess(passInput, passError);
  return true;
}


// ================= CONFIRM PASSWORD =================
function validateConfirmPassword() {

  const confirmPassword = confirmPassInput.value;

  if (confirmPassword === "") {
    confirmPassError.textContent = "";
    confirmPassInput.classList.remove("invalid");
    confirmPassInput.classList.remove("valid");
    return false;
  }

  if (confirmPassword !== passInput.value) {
    showError(
      confirmPassInput,
      confirmPassError,
      "Passwords do not match"
    );
    return false;
  }

  showSuccess(confirmPassInput, confirmPassError);
  return true;
}


// ================= SHOW ERROR =================
function showError(input, errorEl, msg) {

  input.classList.remove("valid");
  input.classList.add("invalid");

  errorEl.textContent = msg;
}


// ================= SHOW SUCCESS =================
function showSuccess(input, errorEl) {

  input.classList.remove("invalid");
  input.classList.add("valid");

  errorEl.textContent = "";
}


// ================= BUTTON CONTROL =================
function toggleButton() {

  if (
    validateName() &&
    validateEmail() &&
    validatePassword() &&
    validateConfirmPassword()
  ) {
    submitBtn.disabled = false;
  } else {
    submitBtn.disabled = true;
  }

}


// ================= REAL TIME VALIDATION =================
nameInput.addEventListener("input", () => {

  validateName();
  toggleButton();

});

emailInput.addEventListener("input", () => {

  validateEmail();
  toggleButton();

});

passInput.addEventListener("input", () => {

  validatePassword();
  validateConfirmPassword();
  toggleButton();

});

confirmPassInput.addEventListener("input", () => {

  validateConfirmPassword();
  toggleButton();

});


// ================= FORM SUBMIT =================
form.addEventListener("submit", (e) => {

  const validName = validateName();
  const validEmail = validateEmail();
  const validPass = validatePassword();
  const validConfirm = validateConfirmPassword();

  if (!(validName && validEmail && validPass && validConfirm)) {

    e.preventDefault();

  } else {

    alert("Registration successful!");

  }

});