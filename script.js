/* THEME TOGGLE */
const themeButton = document.getElementById("themeToggle");
const body = document.body;

/* CHANGE THEME */
themeButton.addEventListener("click", function () {
    body.classList.toggle("dark-theme");
    if (body.classList.contains("dark-theme")) {
        /* Change icon */
        themeButton.textContent = "☀️";
        /* Update accessibility label */
        themeButton.setAttribute(
            "aria-label",
            "Switch to light mode"
        );
        /* Save theme preference */
        localStorage.setItem("theme", "dark");
    } else {
        /* Change icon */
        themeButton.textContent = "🌙";
        /* Update accessibility label */
        themeButton.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );
        /* Save theme preference */
        localStorage.setItem("theme", "light");
    }
});

/* LOAD SAVED THEME */
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    body.classList.add("dark-theme");
    themeButton.textContent = "☀️";
    themeButton.setAttribute(
        "aria-label",
        "Switch to light mode"
    );
}