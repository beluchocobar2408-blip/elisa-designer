function globalBackgrounds(backgrounds) {
    document.documentElement.style.setProperty("--bg-basic", `url(${backgrounds.bgBasic})`);
    document.documentElement.style.setProperty("--bg-flowers", `url(${backgrounds.bgFlowers})`);
    document.documentElement.style.setProperty("--bg-leaves", `url(${backgrounds.bgLeaves})`);
    document.documentElement.style.setProperty("--bg-footer", `url(${backgrounds.bgFooter})`);
}

function loadCover(cover) {
    const seal = document.getElementById("cover-seal");
    const text = document.getElementById("cover-text");
    const flowerTop = document.getElementById("flower-top");
    const flowerBottom = document.getElementById("flower-bottom");
    seal.src = cover.btnCover;
    seal.alt = cover.alt;
    text.innerHTML = cover.coverText;
    if(cover.flowersMobile){
        flowerTop.src = cover.flowersMobile.top;
        flowerBottom.src = cover.flowersMobile.bottom;
    }
}
function loadInvitationHeader(data) {
    const coupleLink = document.getElementById("couple-link");
    const imgCouple = document.getElementById("couple-img");
    const blessing = document.getElementById("blessing-text");
    const beforeNames = document.querySelector(".before-names");
    const groom = document.querySelector(".groom-name");
    const andSymbol = document.querySelector(".and");
    const bride = document.querySelector(".bride-name");
    const message = document.getElementById("message-header");

    const day = document.querySelector(".date__day");
    const dayNumber = document.querySelector(".date__day-number");
    const month = document.querySelector(".date__month-text");

    const daysText = document.getElementById("days-text");
    const hoursText = document.getElementById("hours-text");
    const minutesText = document.getElementById("minutes-text");
    const secondsText = document.getElementById("seconds-text");

    if (coupleLink) {
        coupleLink.href = data.imgCouple;
        coupleLink.classList.add("glightbox-header");
    }
    imgCouple.src = data.imgCouple;
    imgCouple.alt = data.alt;
    blessing.textContent = data.blessingText;
    beforeNames.textContent = data.coupleNames.beforeNames;
    groom.textContent = data.coupleNames.groom;
    andSymbol.textContent = data.coupleNames.and;
    bride.textContent = data.coupleNames.bride;
    message.textContent = data.message;
    day.textContent = data.eventDate.day;
    dayNumber.textContent = data.eventDate.dayNumber;
    month.textContent = data.eventDate.monthText;

    daysText.textContent = data.countDownText.days;
    hoursText.textContent = data.countDownText.hours;
    minutesText.textContent = data.countDownText.minutes;
    secondsText.textContent = data.countDownText.seconds;
}

function loadEventDetails(details) {
    const title = document.getElementById("event-title");
    const description = document.getElementById("event-text");
    const eventList = document.querySelectorAll(".list .event__item");
    const gratefulIcon = document.getElementById("grateful-icon");
    const gratefulText = document.getElementById("gratefulness-text");
    const start = document.getElementById("start-text");
    const remark = document.getElementById("remark");
    const end = document.getElementById("end-text");

    title.textContent = details.detailTitle;
    description.textContent = details.ceremonyDescription;

    eventList.forEach((element, index) => {
        const itemData = details.eventList[index];
        if (!itemData) return;

        const icon = element.querySelector(".event__icon");
        const itemTitle = element.querySelector(".title__event");
        const itemDescription = element.querySelector(".item__description");

        icon.src = itemData.iconSec;
        icon.alt = itemData.alt;
        itemTitle.textContent = itemData.titleSec;
        itemDescription.textContent = itemData.descriptionSec;
    });
    gratefulIcon.src = details.iconQ;
    gratefulIcon.alt = details.alt;
    gratefulText.textContent = details.gratefulnessText;
    start.textContent = details.closingMessage.start;
    remark.textContent = details.closingMessage.highlight;
    end.textContent = details.closingMessage.end;
}

function loadGallery(gallery) {
    const video = document.getElementById("couple-video");
    const galleryGrid = document.querySelector(".gallery__images");

    video.src = gallery.video;

    galleryGrid.innerHTML = "";
    gallery.galleryImages.forEach(image => {
    const item = document.createElement("div");
    item.classList.add("gallery__item");
    const link = document.createElement("a");
    link.href = image.src;
    link.classList.add("glightbox-gallery");
    link.setAttribute("data-gallery", "wedding-gallery");
    const img = document.createElement("img");
    img.src = image.src;
    img.alt = image.alt;
    img.loading = "lazy";

    link.appendChild(img);
    item.appendChild(link);
    galleryGrid.appendChild(item);
});
}

function loadHistory(data) {
    const title = document.getElementById("history-title");
    const icon = document.getElementById("history__icon");
    const historyText = document.getElementById("history-text");

    const firstLine = document.getElementById("first-line");
    const firstParagraph = document.getElementById("first-paragraph");
    const secondParagraph = document.getElementById("second-paragraph");
    const secondLine = document.getElementById("second-line");
    const secondParagraphSec = document.getElementById("second-paragraph-sec");
    const thirdLine = document.getElementById("third-line");
    const thirdParagraph = document.getElementById("third-paragraph");
    const thirdLineSec = document.getElementById("third-line-sec");
    const thirdParagraphSec = document.getElementById("third-paragraph-sec");

    title.textContent = data.couplesMessage;
    icon.src = data.message.quoteIcon;
    icon.alt = data.message.alt;
    historyText.textContent = data.message.historyDescription;

    firstLine.textContent = data.history.firstHighlight;
    firstParagraph.textContent = data.history.firstParagraph;
    secondParagraph.textContent = data.history.secondParagraph;
    secondLine.textContent = data.history.secondHighlight;
    secondParagraphSec.textContent = data.history.secondParagraph2;
    thirdLine.textContent = data.history.thirdHighlight;
    thirdParagraph.textContent = data.history.thirdParagraph;
    thirdLineSec.textContent = data.history.thirdHighlight2;
    thirdParagraphSec.textContent = data.history.thirdParagraph2;

}

function loadDressCode(data) {
    const title = document.getElementById("dress-code-title");
    const description = document.getElementById("dress-code-text");
    const maleTitle = document.getElementById("dress-code-title1");
    const maleDescription = document.getElementById("dress-code-description1");
    const icon = document.getElementById("vestment-icon");
    const femaleTitle = document.getElementById("dress-code-title2");
    const femaleDescription = document.getElementById("dress-code-description2");

    title.textContent = data.titleDressCode;
    description.textContent = data.descriptionDressCode;
    maleTitle.textContent = data.maleDressCode;
    maleDescription.textContent = data.maleDescription;
    icon.src = data.dressCodeIcon;
    icon.alt = data.alt;
    femaleTitle.textContent = data.femaleDressCode;
    femaleDescription.textContent = data.femaleDescription;
}

function loadExtras(data) {
    const giftsTitle = document.getElementById("detail__title-gifts");
    const giftsDescription = document.getElementById("gifts-description");
    const lodgingTitle = document.getElementById("detail__title-lodging");
    const lodgingDescription = document.getElementById("lodging-description");
    const lodgingPlaces = document.querySelectorAll(".lodging__place");

    giftsTitle.textContent = data.gifts;
    giftsDescription.textContent = data.giftsDescription;
    lodgingTitle.textContent = data.lodging.lodgingTitle;
    lodgingDescription.textContent = data.lodging.description;

    data.lodging.lodgingList.forEach((place, index) => {
        const location = lodgingPlaces[index];
        if (!location) return;
        const name = location.querySelector(".lodging__name");
        const description = location.querySelector(".lodging__description");
        const phone = location.querySelector(".lodging__phone");

        name.textContent = place.hotelName;
        description.textContent = place.hotelReservation;
        phone.textContent = place.hotelPhone;
    });
}

function loadFooter(data) {
    const title = document.getElementById("footer__title");
    const text = document.getElementById("footer__text");
    const button = document.getElementById("save-event-date");

    title.textContent = data.footerTitle;
    text.textContent = data.footerText;
    button.innerHTML = `
    <img class="mark__icon" src="${data.footerButton.iconB}" alt="${data.footerButton.alt}">
    ${data.footerButton.textB}`;
    button.href = data.footerButton.link;
    button.target = "_blank";
    button.rel = "noopener noreferrer";
}

function loadScrollToTopButton(data) {
    const button = document.getElementById("scroll-top");
    const icon = document.getElementById("scroll-icon");
    icon.src = data.icon
    icon.alt = data.alt;
    button.href = data.target;
}

async function loadData() {
    try {
        const response = await fetch("assets/data/data.json");
        const data = await response.json();
        globalBackgrounds(data.global.backgrounds);
        loadCover(data.cover);
        loadInvitationHeader(data.invitationHeader);
        loadEventDetails(data.eventDetails);
        loadGallery(data.gallery);
        loadHistory(data.historySec);
        loadDressCode(data.dressCode);
        loadExtras(data.extraInfo);
        loadFooter(data.footer);
        loadScrollToTopButton(data.scrollTop);
        setCountDown(data.invitationHeader.eventDate.datetime);

        const headerLightbox = GLightbox({
            selector: ".glightbox-header",
            loop: false,
            touchNavigation: false,
            draggable: false,
            arrows: false
        });
        const galleryLightbox = GLightbox({
            selector: ".glightbox-gallery",
            loop: true,
            touchNavigation: true,
            draggable: true,
            arrows: true
        });
        [headerLightbox, galleryLightbox].forEach(instance => {
            instance.on('open', () => {
                if (document.activeElement && document.activeElement.blur) {
                    document.activeElement.blur();
                }
            });
        });
        document.addEventListener('click', e => {
            const anchor = e.target.closest('a.glightbox-gallery, a.glightbox-header');
            if (anchor && anchor.blur) {
                setTimeout(() => anchor.blur(), 0);
            }
        });
    } catch (error) {
        console.log("Error cargando datos", error);
    }
}
document.addEventListener("DOMContentLoaded", () => {
    loadData();
});