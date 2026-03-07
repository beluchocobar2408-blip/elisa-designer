document.addEventListener("DOMContentLoaded", () => {
    setCover();
    setScrollToTop();
});

function setCover() {
    const cover = document.getElementById("cover");
    const openCoverBtn = document.getElementById("cover-open");
    const invitation = document.querySelector(".invitation");

    window.scrollTo(0, 0);
    document.body.classList.add("no-scroll");
    
    const prevent = e => e.preventDefault();
    cover.addEventListener("wheel", prevent, { passive: false });
    cover.addEventListener("touchmove", prevent, { passive: false });

    openCoverBtn.addEventListener("click", () => {
        cover.classList.add("is-hidden");
        document.body.classList.remove("no-scroll");
        cover.removeEventListener("wheel", prevent);
        cover.removeEventListener("touchmove", prevent);
        setTimeout(() => {
            invitation.classList.add("is-visible");
            cover.remove();
            window.dispatchEvent(new Event("scroll"));
        }, 800);
    });
}

function setCountDown(eventString) {
    const theEventDate = new Date(eventString).getTime();
    const EventDays = document.getElementById("days");
    const EventHours = document.getElementById("hours");
    const EventMinutes = document.getElementById("minutes");
    const EventSeconds = document.getElementById("seconds");

    function formatNumber(number) {
        return number < 10 ? `0${number}` : number;
    }
    function updateCountDown() {
        const now = new Date().getTime();
        const timeDifference = theEventDate - now;
        if (timeDifference <= 0) {
            EventDays.textContent = "00";
            EventHours.textContent = "00";
            EventMinutes.textContent = "00";
            EventSeconds.textContent = "00";
            return;
        }
        const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDifference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((timeDifference / (1000 * 60)) % 60);
        const seconds = Math.floor((timeDifference / 1000) % 60);

        EventDays.textContent = formatNumber(days);
        EventHours.textContent = formatNumber(hours);
        EventMinutes.textContent = formatNumber(minutes);
        EventSeconds.textContent = formatNumber(seconds);
    }
    updateCountDown();
    setInterval(updateCountDown, 1000);
}

function setScrollToTop() {
    const btn = document.getElementById("scroll-top");
    if (!btn) return;
    const showAfter = 150;
    const scrolledY = () => window.scrollY;
    const toggle = () => {
        if (document.body.classList.contains("no-scroll")) {
            btn.classList.remove("is-visible");
            return;
        }
        btn.classList.toggle("is-visible", scrolledY() > showAfter);
    };
    document.addEventListener("scroll", toggle);
    toggle();
}