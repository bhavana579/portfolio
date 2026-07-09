


const menu = document.getElementById("menu-toggle");
const nav = document.getElementById("nav-links");

if (menu && nav) {

    const icon = menu.querySelector("i");

    menu.addEventListener("click", () => {

        nav.classList.toggle("active");

        if (icon) {
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");
        }

    });

    document.querySelectorAll("#nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            nav.classList.remove("active");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        });

    });

}



function toggleCard(imgElement) {

    const cardContent = imgElement.parentElement;
    const cardInfo = cardContent.querySelector(".card-info");

    if (cardInfo) {
        cardInfo.classList.toggle("show");
    }

}
