const hamburgerInput = document.getElementById("hamburger-input");
const mobilePathButton = document.getElementById("mobile-path-button");
const mobilePathLinks = document.getElementById("mobile-path-links");


// Open/close the Your Path submenu
mobilePathButton.addEventListener("click", function () {
    mobilePathLinks.classList.toggle("open");
});


// Close menu when a link is clicked
document.querySelectorAll("#sidebar-menu a").forEach(function (link) {
    link.addEventListener("click", function () {
        hamburgerInput.checked = false;
    });
});