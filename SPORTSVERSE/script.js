// SPORTSVERSE simple interactions
const loginForm = document.getElementById("loginForm");
const guestBtn = document.getElementById("guestBtn");

// Demo login: required fields are checked by the browser; credentials are not stored.
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (loginForm.checkValidity()) {
      window.location.href = "home.html";
    } else {
      loginForm.reportValidity();
    }
  });
}
if (guestBtn) {
  guestBtn.addEventListener("click", function () {
    window.location.href = "home.html";
  });
}

// Dark/light mode toggle on content pages
const themeBtn = document.getElementById("themeBtn");
if (themeBtn) {
  themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light");
    themeBtn.textContent = document.body.classList.contains("light") ? "🌙 Dark" : "☀️ Light";
  });
}

// Show back-to-top button after scrolling
const topBtn = document.getElementById("topBtn");
if (topBtn) {
  window.addEventListener("scroll", function () {
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";
  });
  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
