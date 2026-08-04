const themeButton = document.getElementById("themeToggle");
const body = document.body;

themeButton.addEventListener("click", function() {
    body.classList.toggle("dark-theme");

    if (body.classList.contains("dark-theme")) {
        themeButton.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        themeButton.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }
});

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){
    body.classList.add("dark-theme");
    themeButton.textContent = "☀️";
}