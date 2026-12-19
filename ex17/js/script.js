(function () {
  const form = document.getElementById("registerForm");
  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");

  const fullNameFeedback = document.getElementById("fullNameFeedback");
  const emailFeedback = document.getElementById("emailFeedback");
  const passwordFeedback = document.getElementById("passwordFeedback");
  const confirmPasswordFeedback = document.getElementById("confirmPasswordFeedback");
  const formStatus = document.getElementById("formStatus");

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldState(input, feedbackEl, isValid, message) {
    input.classList.toggle("is-valid", isValid);
    input.classList.toggle("is-invalid", !isValid);
    feedbackEl.className = "feedback " + (isValid ? "valid" : "error");
    feedbackEl.textContent = (isValid ? "✓ " : "✗ ") + message;
  }

  function validateFullName() {
    const val = fullName.value.trim();
    if (!val) {
      setFieldState(fullName, fullNameFeedback, false, "Họ và tên không được để trống");
      return false;
    }
    setFieldState(fullName, fullNameFeedback, true, "Hợp lệ");
    return true;
  }

  function validateEmail() {
    const val = email.value.trim();
    if (!val) {
      setFieldState(email, emailFeedback, false, "Email không được để trống");
      return false;
    }
    if (!EMAIL_REGEX.test(val)) {
      setFieldState(email, emailFeedback, false, "Email không hợp lệ (ví dụ: ten@mien.com)");
      return false;
    }
    setFieldState(email, emailFeedback, true, "Hợp lệ");
    return true;
  }

  function validatePassword() {
    const val = password.value;
    if (val.length < 6) {
      setFieldState(password, passwordFeedback, false, "Mật khẩu phải có ít nhất 6 ký tự");
      return false;
    }
    setFieldState(password, passwordFeedback, true, "Hợp lệ");
    return true;
  }

  function validateConfirmPassword() {
    const val = confirmPassword.value;
    if (!val) {
      setFieldState(confirmPassword, confirmPasswordFeedback, false, "Vui lòng xác nhận mật khẩu");
      return false;
    }
    if (val !== password.value) {
      setFieldState(confirmPassword, confirmPasswordFeedback, false, "Mật khẩu xác nhận không khớp");
      return false;
    }
    setFieldState(confirmPassword, confirmPasswordFeedback, true, "Hợp lệ");
    return true;
  }

  fullName.addEventListener("input", validateFullName);
  email.addEventListener("input", validateEmail);
  password.addEventListener("input", function () {
    validatePassword();
    if (confirmPassword.value) validateConfirmPassword();
  });
  confirmPassword.addEventListener("input", validateConfirmPassword);

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const okName = validateFullName();
    const okEmail = validateEmail();
    const okPass = validatePassword();
    const okConfirm = validateConfirmPassword();

    if (okName && okEmail && okPass && okConfirm) {
      formStatus.className = "form-status success";
      formStatus.textContent = "✓ Đăng ký thành công! Tất cả thông tin đều hợp lệ.";
    } else {
      formStatus.className = "form-status error";
      formStatus.textContent = "Vui lòng sửa các thông tin chưa hợp lệ trước khi gửi.";
    }
  });
})();
