(function () {
  const form = document.getElementById("clubForm");
  const msg = document.getElementById("formMessage");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      event.stopPropagation();
      form.classList.add("was-validated");
      msg.classList.add("d-none");
      return;
    }

    form.classList.add("was-validated");
    const hoTen = document.getElementById("hoTen").value.trim();
    msg.textContent = "Đăng ký tham gia CLB Lập trình Web thành công cho sinh viên " + hoTen + "!";
    msg.classList.remove("d-none");
  });

  form.addEventListener("reset", function () {
    form.classList.remove("was-validated");
    msg.classList.add("d-none");
  });
})();
