"use strict";

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const button = item.querySelector(".faq-question");

    button.addEventListener("click", () => {

        if (item.classList.contains("active")) {

            return;

        }

        faqItems.forEach(faq => {

            faq.classList.remove("active");

        });

        item.classList.add("active");

    });

});

"use strict";

const form = document.getElementById("contactForm");

const submitBtn = document.getElementById("submitBtn");

const success = document.getElementById("formSuccess");

const fields = {

    name: document.getElementById("name"),

    email: document.getElementById("email"),

    subject: document.getElementById("subject"),

    message: document.getElementById("message")

};

form.addEventListener("submit", function(e){

    e.preventDefault();

    let valid = true;

    Object.values(fields).forEach(field=>{

        field.classList.remove("input-error");

    });

    if(fields.name.value.trim().length<3){

        valid=false;

        fields.name.classList.add("input-error");

    }

    const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(fields.email.value.trim())){

        valid=false;

        fields.email.classList.add("input-error");

    }

    if(fields.subject.value.trim().length<5){

        valid=false;

        fields.subject.classList.add("input-error");

    }

    if(fields.message.value.trim().length<20){

        valid=false;

        fields.message.classList.add("input-error");

    }

    if(!valid){

        return;

    }

    submitBtn.classList.add("loading");

    submitBtn.textContent="Sending...";

    setTimeout(()=>{

        submitBtn.classList.remove("loading");

        submitBtn.innerHTML='✓ Sent Successfully';

        success.style.display="flex";

        requestAnimationFrame(()=>{

            success.classList.add("show");

        });

        form.reset();

    },1500);

});

/*==================================
Statistics Counter
==================================*/

const counters = document.querySelectorAll(".counter");

const statsSection = document.querySelector(".stats-container");

let counterStarted = false;

const counterObserver = new IntersectionObserver(entries => {

    if (!entries[0].isIntersecting || counterStarted) {

        return;

    }

    counterStarted = true;

    counters.forEach(counter => {

        const target = Number(counter.dataset.target);

        const suffix = counter.dataset.suffix;

        const duration = 2000;

        const start = performance.now();

        function update(currentTime) {

            const progress = Math.min((currentTime - start) / duration, 1);

            const value = target * progress;

            if (Number.isInteger(target)) {

                counter.textContent =
                    Math.floor(value) + suffix;

            } else {

                counter.textContent =
                    value.toFixed(1) + suffix;

            }

            if (progress < 1) {

                requestAnimationFrame(update);

            }

        }

        requestAnimationFrame(update);

    });

});

counterObserver.observe(statsSection);

/*==================================
Scroll Reveal
==================================*/

const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.15

});

revealItems.forEach(item => {

    revealObserver.observe(item);

});
