(function () {
  const roseImg = document.getElementById("roseImg");
  const controls = document.getElementById("filterControls");

  controls.addEventListener("click", function (event) {
    const btn = event.target.closest(".fx-btn");
    if (!btn) return;

    const fxClass = btn.dataset.fx;
    roseImg.className = fxClass;

    controls.querySelectorAll(".fx-btn").forEach(function (el) {
      el.classList.toggle("active", el === btn);
    });
  });
})();
