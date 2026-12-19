(function () {
  const DAYS_VI = [
    "Chủ nhật",
    "Thứ hai",
    "Thứ ba",
    "Thứ tư",
    "Thứ năm",
    "Thứ sáu",
    "Thứ bảy"
  ];

  const calYear = document.getElementById("calYear");
  const calMonth = document.getElementById("calMonth");
  const calDay = document.getElementById("calDay");
  const calWeekday = document.getElementById("calWeekday");
  const greetingEl = document.getElementById("greeting");
  const errorMsg = document.getElementById("errorMsg");

  const inputDay = document.getElementById("inputDay");
  const inputMonth = document.getElementById("inputMonth");
  const inputYear = document.getElementById("inputYear");
  const form = document.getElementById("calendarForm");

  function getGreetingByHour(hour) {
    if (hour < 12) return "Chào buổi sáng!";
    if (hour < 18) return "Chào buổi chiều!";
    return "Chào buổi tối!";
  }

  function renderCalendar(day, month, year) {
    const dateObj = new Date(year, month - 1, day);
    const isValid =
      dateObj.getFullYear() === year &&
      dateObj.getMonth() === month - 1 &&
      dateObj.getDate() === day;

    if (!isValid) {
      errorMsg.textContent = "Ngày tháng năm không hợp lệ. Vui lòng kiểm tra lại.";
      return;
    }

    errorMsg.textContent = "";
    calYear.textContent = String(year);
    calMonth.textContent = "Tháng " + (dateObj.getMonth() + 1);
    calDay.textContent = String(day);
    calWeekday.textContent = DAYS_VI[dateObj.getDay()];
    greetingEl.textContent = getGreetingByHour(new Date().getHours());
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const d = parseInt(inputDay.value, 10);
    const m = parseInt(inputMonth.value, 10);
    const y = parseInt(inputYear.value, 10);

    if (Number.isNaN(d) || Number.isNaN(m) || Number.isNaN(y)) {
      errorMsg.textContent = "Vui lòng nhập đầy đủ Ngày, Tháng, Năm.";
      return;
    }

    renderCalendar(d, m, y);
  });

  // Hiển thị ngày hiện tại khi mở trang
  const today = new Date();
  inputDay.value = today.getDate();
  inputMonth.value = today.getMonth() + 1;
  inputYear.value = today.getFullYear();
  renderCalendar(today.getDate(), today.getMonth() + 1, today.getFullYear());
})();
