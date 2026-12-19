(function () {
  const toggleBtn = document.getElementById("themeToggle");
  const statusText = document.getElementById("statusText");

  function syncUI() {
    const isDark = document.body.classList.contains("toi");
    toggleBtn.setAttribute("aria-checked", String(isDark));
    statusText.textContent = isDark
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang bật).";
  }

  toggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("toi");
    syncUI();
  });

  syncUI();
})();
