// ===== LOGIN FUNCTION =====
function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    // Get saved credentials from localStorage
    const savedUser = localStorage.getItem("stms_username") || "admin";
    const savedPass = localStorage.getItem("stms_password") || "12345";

    if (user === savedUser && pass === savedPass) {
        window.location.href = "index.html";
    } else {
        document.getElementById("errorMsg").innerHTML = "Incorrect username or password!";
    }
}

// ===== DARK/LIGHT MODE =====
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const html = document.documentElement;

// Load saved theme
let currentTheme = localStorage.getItem("theme") || "light";
html.setAttribute("data-bs-theme", currentTheme);
themeIcon.className = currentTheme === "light" ? "bi bi-moon-fill fs-4" : "bi bi-sun-fill fs-4";

// Toggle theme
themeToggle.addEventListener("click", () => {
    let theme = html.getAttribute("data-bs-theme");
    let newTheme = theme === "light" ? "dark" : "light";
    html.setAttribute("data-bs-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    themeIcon.className = newTheme === "light" ? "bi bi-moon-fill fs-4" : "bi bi-sun-fill fs-4";
});

// ===== OPTIONAL: UPDATE PROFILE (username/password) =====
function updateProfile(newUser, newPass) {
    localStorage.setItem("stms_username", newUser);
    localStorage.setItem("stms_password", newPass);
    alert("Profile updated successfully!");
}

}