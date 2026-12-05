
// Select HTML elements

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// Mobile menu functionality

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


// Close menu after clicking a navigation link

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("show");

    });

});


// Play button interaction

const playButton = document.querySelector(".play-button");

playButton.addEventListener("click", function () {

    alert("Welcome to our modern home showcase!");

});
