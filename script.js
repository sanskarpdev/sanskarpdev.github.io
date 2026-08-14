/* THEME TOGGLE */
const themeButton = document.getElementById("themeToggle");
const body = document.body;

/* CHANGE THEME */
themeButton.addEventListener("click", function () {
    body.classList.toggle("dark-theme");

    if (body.classList.contains("dark-theme")) {
        themeButton.textContent = "☀️";

        themeButton.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

        localStorage.setItem("theme", "dark");
    } else {
        themeButton.textContent = "🌙";

        themeButton.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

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


/* TAB TITLE ANIMATION */
const nameTitle = "Sanskar Patil";
const titleWords = ["CSE", "Student"];

let nameIndex = 0;
let wordIndex = 0;

function typeName() {
    if (nameIndex <= nameTitle.length) {
        document.title = nameTitle.substring(0, nameIndex);
        nameIndex++;

        setTimeout(typeName, 130);
    } else {
        setTimeout(showCSE, 1800);
    }
}

function showCSE() {
    document.title = titleWords[0];
    setTimeout(showStudent, 1200);
}

function showStudent() {
    document.title = titleWords[1];
    setTimeout(startNameAgain, 1600);
}

function startNameAgain() {
    nameIndex = 0;
    typeName();
}
typeName();