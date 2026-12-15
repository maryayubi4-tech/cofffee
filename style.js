
// MOBILE MENU

const mobileMenu = document.getElementById("mobileMenu");

const navLinks = document.querySelector(".nav-links");

mobileMenu.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});


// CLOSE MOBILE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});


// SHOPPING CART

let cartCount = 0;

const cartNumber = document.getElementById("cartCount");

const cartButtons = document.querySelectorAll(".add-cart");

cartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        cartCount++;

        cartNumber.textContent = cartCount;

        button.textContent = "✓";

        setTimeout(function() {

            button.textContent = "+";

        }, 700);

    });

});


// NAVBAR SCROLL EFFECT

window.addEventListener("scroll", function() {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(8, 6, 4, 0.97)";

    } else {

        navbar.style.background = "rgba(12, 9, 7, 0.88)";

    }

});
