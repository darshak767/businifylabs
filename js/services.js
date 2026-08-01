const technologyItems = document.querySelectorAll(".technology-item");

technologyItems.forEach((item) => {
    item.classList.add("ready");
});

/*=========================================
        PROJECT SCROLL REVEAL
==========================================*/

const projectCards = document.querySelectorAll(".project-card");

const projectObserver = new IntersectionObserver(

    (entries)=>{

        entries.forEach((entry)=>{

            if(entry.isIntersecting){

                entry.target.classList.add("show");

                projectObserver.unobserve(entry.target);

            }

        });

    },

    {

        threshold:.2

    }

);

projectCards.forEach((card)=>{

    projectObserver.observe(card);

});