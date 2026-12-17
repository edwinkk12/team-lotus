// ========================================
// TEAM LOTUS WEBSITE JAVASCRIPT
// ========================================

const API_URL = "https://script.google.com/macros/s/AKfycbwmfZ3UoSSNYb4CpvUN0B8XflGKqRcYbdTX6MtQSzeFuxk2DKk0hH27fbJhpujfcMUm/exec";

// ========================================
// MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.innerHTML = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    const navigationLinks = document.querySelectorAll(".nav-links a");

    navigationLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");
            menuToggle.innerHTML = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");
            menuToggle.innerHTML = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}

// ========================================
// PUBLIC SUGGESTIONS SYSTEM
// ========================================

const suggestionForm = document.getElementById("suggestionForm");

const suggestionList = document.getElementById("suggestionList");
const suggestionStatus = document.getElementById("suggestionStatus");

const formMessage = document.getElementById("formMessage");

const submitButton = document.getElementById("submitSuggestion");

let loadingSuggestions = false;

// ========================================
// LOAD PUBLIC SUGGESTIONS USING JSONP
// ========================================

function loadSuggestions() {

    if (loadingSuggestions || !suggestionList) return;

    loadingSuggestions = true;

    const callbackName = "teamLotusCallback";

    const oldScript = document.getElementById("lotusJsonpScript");

    if (oldScript) oldScript.remove();

    const script = document.createElement("script");

    script.id = "lotusJsonpScript";

    const timeout = setTimeout(function() {

        loadingSuggestions = false;
        script.remove();

        if (suggestionStatus) {
            suggestionStatus.textContent =
                "Unable to load suggestions. Please try again.";
        }

    }, 12000);

    window[callbackName] = function(result) {

        clearTimeout(timeout);

        loadingSuggestions = false;

        script.remove();

        delete window[callbackName];

        if (!result || !result.success) {

            suggestionStatus.textContent =
                "Unable to load suggestions.";

            return;

        }

        displaySuggestions(result.suggestions || []);

    };

    script.src = API_URL
        + "?callback=" + callbackName
        + "&t=" + Date.now();

    script.onerror = function() {

        clearTimeout(timeout);
        loadingSuggestions = false;
        script.remove();

        delete window[callbackName];

        suggestionStatus.textContent =
            "Connection problem. Please refresh the page.";

    };

    document.body.appendChild(script);

}

// ========================================
// DISPLAY PUBLIC SUGGESTIONS
// ========================================

function displaySuggestions(suggestions) {

    suggestionList.innerHTML = "";

    if (suggestions.length === 0) {

        suggestionStatus.textContent =
            "No suggestions yet. Be the first to share an idea!";

        return;

    }

    suggestionStatus.textContent =
        suggestions.length + " public suggestion(s)";

    suggestions.forEach(function(item) {

        const card = document.createElement("article");

        card.className = "suggestion-card";

        const heading = document.createElement("div");

        heading.className = "suggestion-card-heading";

        const type = document.createElement("span");

        type.className = "suggestion-type";
        type.textContent = item.type || "Other";

        const date = document.createElement("span");

        date.className = "suggestion-date";
        date.textContent = item.date || "";

        heading.appendChild(type);
        heading.appendChild(date);

        const name = document.createElement("h3");

        name.textContent = item.name || "Anonymous";

        const message = document.createElement("p");

        message.textContent = item.suggestion || "";

        card.appendChild(heading);
        card.appendChild(name);
        card.appendChild(message);

        suggestionList.appendChild(card);

    });

}

// ========================================
// SUBMIT A NEW SUGGESTION
// ========================================

if (suggestionForm) {

    suggestionForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const type = document.getElementById("type").value;

        const suggestion = document.getElementById("suggestion").value.trim();

        if (!name || !type || !suggestion) {

            formMessage.textContent =
                "Please complete all fields.";

            formMessage.className = "form-message error";

            return;

        }

        if (name.length > 60 || suggestion.length > 1000) {

            formMessage.textContent =
                "Please shorten your name or suggestion.";

            formMessage.className = "form-message error";

            return;

        }

        submitButton.disabled = true;

        submitButton.textContent = "SUBMITTING...";

        formMessage.textContent = "Sending your suggestion...";

        formMessage.className = "form-message";

        try {

            // Send a simple text/plain request to Apps Script.
            // no-cors means the browser cannot read the response.

            await fetch(API_URL, {

                method: "POST",

                mode: "no-cors",

                headers: {
                    "Content-Type": "text/plain;charset=utf-8"
                },

                body: JSON.stringify({
                    name: name,
                    type: type,
                    suggestion: suggestion
                })

            });

            formMessage.textContent =
                "Your suggestion has been sent. It should appear on the public board shortly.";

            formMessage.className = "form-message success";

            suggestionForm.reset();

            // Allow the spreadsheet time to update.

            await new Promise(resolve => setTimeout(resolve, 2000));

            loadSuggestions();

        } catch (error) {

            console.error("Suggestion submission error:", error);

            formMessage.textContent =
                "There was a connection problem. Please try again.";

            formMessage.className = "form-message error";

        } finally {

            submitButton.disabled = false;

            submitButton.textContent = "SEND SUGGESTION";

        }

    });

}

// ========================================
// INITIALIZE PUBLIC BOARD
// ========================================

loadSuggestions();

// CHECK FOR NEW SUGGESTIONS EVERY 15 SECONDS

setInterval(loadSuggestions, 15000);

// ========================================
// WEBSITE LOADED
// ========================================

console.log("TEAM LOTUS website loaded successfully!");
console.log("Vision: Sir Edwin - Chief Strategist");
console.log("CEO: AJO");
console.log("Public suggestions board initialized.");


