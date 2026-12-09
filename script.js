

const carouselSlides = document.querySelectorAll(".image-carrousel-slide");
const carouselDots = document.querySelectorAll(".image-carrousel-dot");

const previousImage = document.getElementById("previousImage");
const nextImage = document.getElementById("nextImage");

let currentImage = 0;

function showImage(index) {

    for (let i = 0; i < carouselSlides.length; i++) {
        carouselSlides[i].style.opacity = "0";
        carouselDots[i].classList.remove("active");
    }

    currentImage = index;

    carouselSlides[currentImage].style.opacity = "1";
    carouselDots[currentImage].classList.add("active");
}



nextImage.addEventListener("click", function() {

    let nextIndex = (currentImage + 1) % carouselSlides.length;

    showImage(nextIndex);

});



previousImage.addEventListener("click", function() {

    let previousIndex = (currentImage - 1 + carouselSlides.length) % carouselSlides.length;

    showImage(previousIndex);

});



for (let i = 0; i < carouselDots.length; i++) {

    carouselDots[i].addEventListener("click", function() {

        showImage(i);

    });

}



const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});



const links = document.querySelectorAll(".nav-links a");

for (let i = 0; i < links.length; i++) {

    links[i].addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

}



const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const visitorName = document.getElementById("name").value;

    alert("Thanks for reaching out, " + visitorName + "! Your message has been noted.");

    contactForm.reset();

});
