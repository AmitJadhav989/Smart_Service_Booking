// Navbar Scroll Effect

window.addEventListener("scroll", () => {

    const nav = document.querySelector(".custom-nav");

    if(window.scrollY > 50){
        nav.style.background = "rgba(15,23,42,0.85)";
    }else{
        nav.style.background = "rgba(255,255,255,0.15)";
    }

});


// Animated Counter

const counters = document.querySelectorAll(".stat-card h3");

counters.forEach(counter => {

    let start = 0;
    const target = parseInt(counter.innerText);

    const updateCounter = () => {

        start += target / 100;

        if(start < target){
            counter.innerText = Math.ceil(start) + "+";
            requestAnimationFrame(updateCounter);
        }else{
            counter.innerText = target + "+";
        }
    }

    updateCounter();
});


// Card Hover Glow

const cards = document.querySelectorAll(".feature-card, .service-card");

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const x = e.offsetX;
        const y = e.offsetY;

        card.style.backgroundPosition = `${x}px ${y}px`;
    });
});