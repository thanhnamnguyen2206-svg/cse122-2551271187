(function () {
  const h1 = document.getElementById("h1");
  const h2 = document.getElementById("h2");
  const m1 = document.getElementById("m1");
  const m2 = document.getElementById("m2");
  const s1 = document.getElementById("s1");
  const s2 = document.getElementById("s2");
  const greetingText = document.getElementById("greetingText");

  function setTwoDigits(value, imgTens, imgUnits) {
    const tens = Math.floor(value / 10);
    const units = value % 10;
    imgTens.src = "images/0" + tens + ".gif";
    imgTens.alt = String(tens);
    imgUnits.src = "images/0" + units + ".gif";
    imgUnits.alt = String(units);
  }

  function getGreeting(hour) {
    if (hour < 12) return "Chào buổi sáng";
    if (hour < 18) return "Chào buổi chiều";
    return "Chào buổi tối";
  }

  function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    setTwoDigits(hours, h1, h2);
    setTwoDigits(minutes, m1, m2);
    setTwoDigits(seconds, s1, s2);
    greetingText.textContent = getGreeting(hours);
  }

  updateClock();
  setInterval(updateClock, 1000);
})();
