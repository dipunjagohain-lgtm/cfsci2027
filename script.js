/* =========================================
   CFSCI-27 | script.js
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* 1. Mobile navigation ------------------------------------------ */

    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.getElementById("site-nav");

    function closeMenu() {
        if (!nav || !menuButton) return;
        nav.classList.remove("is-open");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
    }

    if (menuButton && nav) {
        menuButton.addEventListener("click", function () {
            const isOpen = nav.classList.toggle("is-open");
            menuButton.textContent = isOpen ? "✕" : "☰";
            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") closeMenu();
        });
    }


    /* 2. Kolkata clock and countdown -------------------------------- */

    const clock = document.getElementById("clock");
    const daysLeft = document.getElementById("days-left");

    // Conference starts 02 February 2027, India Standard Time
    const conferenceStart = new Date("2027-02-02T00:00:00+05:30");

    const clockFormat = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });

    function updateTime() {
        const now = new Date();

        if (clock) {
            const p = {};
            clockFormat.formatToParts(now).forEach(function (part) {
                p[part.type] = part.value;
            });
            clock.textContent =
                p.year + "-" + p.month + "-" + p.day + " " +
                p.hour + ":" + p.minute + ":" + p.second;
        }

        if (daysLeft) {
            const msPerDay = 24 * 60 * 60 * 1000;
            const days = Math.ceil((conferenceStart - now) / msPerDay);
            daysLeft.textContent = days > 0 ? String(days) : "0";
        }
    }

    updateTime();
    setInterval(updateTime, 1000);


    /* 3. Track accordion: keep one track open ------------------------ */

    const tracks = document.querySelectorAll(".tracks details");

    tracks.forEach(function (item) {
        item.addEventListener("toggle", function () {
            if (!item.open) return;
            tracks.forEach(function (other) {
                if (other !== item) other.open = false;
            });
        });
    });


    /* 4. Back to top ------------------------------------------------- */

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {
        window.addEventListener("scroll", function () {
            backToTop.hidden = window.scrollY < 400;
        });

        backToTop.addEventListener("click", function () {
            window.scrollTo({ top: 0 });
        });
    }

});
