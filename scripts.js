const showPopupBtn = document.querySelector(".login-btn");
const formPopup = document.querySelector(".form-popup");
const hidePopupBtn = document.querySelector(".form-popup .close-btn");
const loginSignupLinks = document.querySelectorAll(".form-box .bottom-link a");
const logoutModal = document.getElementById("logout-modal");

// Login Logic Selectors
const loginForm = document.querySelector(".login form");
const mainContent = document.querySelector("main");
const header = document.querySelector("header");
const dashboard = document.getElementById("dashboard");
const logoutBtn = document.getElementById("logout-btn");

// Show form popup
showPopupBtn.addEventListener("click", () => {
    document.body.classList.add("show-popup");
});


// Hide form popup
hidePopupBtn.addEventListener("click", () => {
    document.body.classList.remove("show-popup");
    formPopup.classList.remove("show-signup");

});


// Handle signup/login links
loginSignupLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        if (link.id === "signup-link") {
            formPopup.classList.add("show-signup");
        } else {
            formPopup.classList.remove("show-signup");

        }

    });

});

// SIMULATION NG LOGIN
loginForm.addEventListener("submit", (e) => {
    e.preventDefault(); // Pipigilan ang page reload
    // Itatago ang Login Popup
    document.body.classList.remove("show-popup");

    // Itatago ang buong website (Header at Main)
    header.style.display = "none";
    mainContent.style.display = "none";

    // Ipakikita ang Dashboard
    dashboard.style.display = "flex";

});


