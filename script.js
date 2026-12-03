
const themeButton = document.getElementById("themeToggle");

// Check saved theme or use light mode
let currentTheme = localStorage.getItem("campus-theme") || "light";

// Apply theme
function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    currentTheme = theme;

    if (theme === "dark") {
        themeButton.textContent = "☀️ Light Mode";
        themeButton.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeButton.textContent = "🌙 Dark Mode";
        themeButton.setAttribute("aria-label", "Switch to dark mode");
    }

    localStorage.setItem("campus-theme", theme);
}

// Toggle theme when button is clicked
themeButton.addEventListener("click", () => {
    const newTheme = currentTheme === "light" ? "dark" : "light";
    applyTheme(newTheme);
});

// Set initial theme
applyTheme(currentTheme);
