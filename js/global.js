"use strict";

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const dropdowns = document.querySelectorAll(".dropdown");

if (hamburger && navMenu) {

    /*==============================
        MOBILE MENU
    ==============================*/

    hamburger.addEventListener("click", () => {

        hamburger.classList.toggle("active");

        navMenu.classList.toggle("active");

        document.body.classList.toggle("menu-open");

    });

    /*==============================
        CLOSE MENU WHEN LINK CLICKED
    ==============================*/

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            hamburger.classList.remove("active");

            navMenu.classList.remove("active");

            document.body.classList.remove("menu-open");

            dropdowns.forEach(dropdown => {

                dropdown.classList.remove("active");

            });

        });

    });

    /*==============================
        MOBILE DROPDOWNS
    ==============================*/

    dropdowns.forEach(dropdown => {

        const trigger = dropdown.querySelector(".nav-link");

        trigger.addEventListener("click", e => {

            if (window.innerWidth <= 992) {

                e.preventDefault();

                dropdown.classList.toggle("active");

            }

        });

    });

    /*==============================
        RESET ON DESKTOP
    ==============================*/

    window.addEventListener("resize", () => {

        if (window.innerWidth > 992) {

            hamburger.classList.remove("active");

            navMenu.classList.remove("active");

            document.body.classList.remove("menu-open");

            dropdowns.forEach(dropdown => {

                dropdown.classList.remove("active");

            });

        }

    });

}