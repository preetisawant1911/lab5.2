document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  const username = document.getElementById("username");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");

  const usernameError = document.getElementById("usernameError");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const confirmPasswordError = document.getElementById("confirmPasswordError");

  function showMessage(span, message, type) {
    span.textContent = message;
    span.className = "message " + type; // apply error or success class
  }

  function validateField(input) {
    const spanError = document.getElementById(`${input.id}Error`);

    switch (input.id) {
      case "username":
        if (input.validity.valueMissing) {
          showMessage(spanError, "Username is required.", "error");
        } else if (input.validity.patternMismatch) {
          showMessage(spanError, "Only letters, numbers, and underscores allowed. Must start with a letter.", "error");
        } else if (input.validity.tooShort) {
          showMessage(spanError, "Username must be at least 5 characters.", "error");
        } else {
          showMessage(spanError, "Looks good!", "success");
        }
        break;
      case "email":
        if (input.validity.valueMissing) {
          showMessage(spanError, "Email is required.", "error");
        } else if (input.validity.typeMismatch) {
          showMessage(spanError, "Please enter a valid email address.", "error");
        } else {
          showMessage(spanError, "Looks good!", "success");
        }
        break;
      case "password":
        if (input.validity.valueMissing) {
          showMessage(spanError, "Password is required.", "error");
        } else if (input.validity.tooShort) {
          showMessage(spanError, "Password must be at least 8 characters.", "error");
        } else if (input.validity.patternMismatch) {
          showMessage(spanError, "Password must include uppercase, lowercase, and a number.", "error");
        } else {
          showMessage(spanError, "Looks good!", "success");
        }
        break;
      case "confirmPassword":
        if (input.value !== password.value || input.value === "") {
          showMessage(spanError, "Passwords do not match.", "error");
        } else {
          showMessage(spanError, "Looks good!", "success");
        }
        break;
    }
  }

  // Attach input + blur events
  [username, email, password, confirmPassword].forEach(input => {
    input.addEventListener("input", () => validateField(input));
    input.addEventListener("blur", () => validateField(input));
  });

  // Form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let allValid = true;
    [username, email, password, confirmPassword].forEach(input => {
      validateField(input);
      if (!input.checkValidity()) {
        allValid = false;
      }
    });

    if (allValid) {
      alert("Registration successful!");
      localStorage.setItem("username", username.value);
      form.reset();
      [usernameError, emailError, passwordError, confirmPasswordError].forEach(span => {
        span.textContent = "";
        span.className = "message";
      });
    } else {
      alert("Please fix the errors before submitting.");
    }
  });
});


