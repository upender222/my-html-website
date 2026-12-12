
function registerUser(event) {
    event.preventDefault();

    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    // Demo only: do not store real passwords in localStorage.
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);

    alert("Registration successful! Please login.");
    window.location.href = "login.html";

    return false;
}

function loginUser(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const savedEmail = localStorage.getItem("userEmail");

    if (email === savedEmail && password.length >= 1) {
        localStorage.setItem("loggedIn", "true");
        alert("Login successful!");
        window.location.href = "profile.html";
    } else {
        alert("Email not found. Please register first.");
    }

    return false;
}

function logoutUser() {
    localStorage.removeItem("loggedIn");
    alert("Logged out successfully!");
    window.location.href = "main.html";
}

function loadProfile() {
    const name = localStorage.getItem("userName");
    const email = localStorage.getItem("userEmail");

    const nameElement = document.getElementById("profileName");
    const emailElement = document.getElementById("profileEmail");

    if (nameElement) {
        nameElement.textContent = name || "Guest";
    }

    if (emailElement) {
        emailElement.textContent = email || "Not available";
    }
}

document.addEventListener("DOMContentLoaded", loadProfile);
