// =================================
// TEAM LOTUS WEBSITE JAVASCRIPT
// =================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// OPEN AND CLOSE MOBILE MENU

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuToggle.innerHTML = "✕";
        menuToggle.setAttribute("aria-expanded", "true");
    } else {
        menuToggle.innerHTML = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }

});

// CLOSE MENU WHEN A LINK IS CLICKED

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
        menuToggle.innerHTML = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// CLOSE MENU WHEN ESCAPE IS PRESSED

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        navLinks.classList.remove("active");
        menuToggle.innerHTML = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    }

});

// WEBSITE LOADED

console.log("TEAM LOTUS website loaded successfully!");
console.log("Vision: Sir Edwin - Chief Strategist");
console.log("CEO: AJO");