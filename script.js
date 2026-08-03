const themeButton = document.getElementById("themeToggle");
const body = document.body;

themeButton.addEventListener("click", function() {
    body.classList.toggle("dark-theme");

    if (body.classList.contains("dark-theme")) {
        themeButton.textContent = "☀️";
    } else {
        themeButton.textContent = "🌙";
    }
});