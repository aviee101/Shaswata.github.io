/* =========================================================
   SHASWATA ROY — PORTFOLIO JS
   Shared across all 5 pages (linked at bottom of each html)
   ========================================================= */


/* ---------------------------------------------------------
   1) LIVE CLOCK
   Runs on every page that has an element with id="liveClock"
--------------------------------------------------------- */
function updateClock() {
    const clockEl = document.getElementById("liveClock");

    // if this page doesn't have a clock element, do nothing
    if (!clockEl) {
        return;
    }

    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // if-else: convert 24-hour time into 12-hour AM/PM format
    let period = "AM";
    if (hours >= 12) {
        period = "PM";
    }
    if (hours > 12) {
        hours = hours - 12;
    }
    if (hours === 0) {
        hours = 12;
    }

    const timeText = pad(hours) + ":" + pad(minutes) + ":" + pad(seconds) + " " + period;

    // build the date part too, e.g. "Sun, Aug 2 2026"
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const dateText = days[now.getDay()] + ", " + months[now.getMonth()] + " " + now.getDate() + " " + now.getFullYear();

    // HTML CONTENT CHANGE
    clockEl.textContent = dateText + "  |  " + timeText;
}

// small helper function used by the clock above
function pad(number) {
    if (number < 10) {
        return "0" + number;
    } else {
        return number;
    }
}

// update immediately, then every second
updateClock();
setInterval(updateClock, 1000);


/* ---------------------------------------------------------
   2) GREETING BUTTON (About page only)
--------------------------------------------------------- */
function showGreeting() {
    const messageEl = document.getElementById("greetMessage");
    const btn = document.getElementById("greetBtn");

    if (!messageEl || !btn) {
        return;
    }

    const hour = new Date().getHours();
    let greeting = "";

    // if-else chain based on current hour
    if (hour < 12) {
        greeting = "Good morning! Thanks for stopping by my portfolio.";
    } else if (hour < 17) {
        greeting = "Good afternoon! Thanks for stopping by my portfolio.";
    } else {
        greeting = "Good evening! Thanks for stopping by my portfolio.";
    }

    messageEl.textContent = greeting;        // HTML CONTENT CHANGE
    btn.setAttribute("disabled", "true");    // HTML ATTRIBUTE CHANGE
    btn.textContent = "Thanks for clicking!"; // content change on the button itself
}


/* ---------------------------------------------------------
   3) POPUP CARD (Show More on Skills & Projects pages)
--------------------------------------------------------- */

// generic function: opens the popup with whatever title/body you give it
function openModal(title, bodyHTML) {
    const overlay = document.getElementById("modalOverlay");
    const content = document.getElementById("modalContent");

    if (!overlay || !content) {
        return;
    }

    content.innerHTML = "<h4>" + title + "</h4>" + bodyHTML; // CONTENT CHANGE
    overlay.classList.add("open");
}

function closeModal() {
    const overlay = document.getElementById("modalOverlay");
    if (!overlay) {
        return;
    }
    overlay.classList.remove("open");
}

// Skills page "Show More" button calls this
function showSkillsDetails() {
    openModal(
        "Tools I Use",
        "<p>VS Code<br>Git &amp; GitHub<br>MS Word / Excel</p>"
    );
}

// Projects page "Show More" button calls this
function showProjectsDetails() {
    openModal(
        "What's Coming Next",
        "<p>A few small practice projects — a calculator, a to-do list, and a portfolio redesign — are planned once I finish my current coursework.</p>"
    );
}
