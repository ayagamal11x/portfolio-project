// الكلمات اللي هتتغير
const words = ["LARRY DANIELS", "DESIGNER", "DEVELOPER"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const targetElement = document.getElementById("element");

window.onscroll = function() {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        nav.classList.add('nav-sticky');
    } else {
        nav.classList.remove('nav-sticky');
    }
};
function typeEffect() {
    const currentFullText = words[wordIndex];

    if (isDeleting) {
        charIndex--;
    } 
    else {
        charIndex++;
    }

    
    targetElement.innerHTML = currentFullText.substring(0, charIndex);
    let speed = isDeleting ? 100 : 200;
    if (!isDeleting && charIndex === currentFullText.length) {
        isDeleting = true;
        speed = 1500; 
    } 
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex++; 
        if (wordIndex === words.length) wordIndex = 0; 
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

window.onload = typeEffect;
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    counter.innerText = '0';

    const updateCounter = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
       
        const increment = target / 200;

        if (count < target) {
            counter.innerText = `${Math.ceil(count + increment)}`;
            setTimeout(updateCounter, 10); 
        } else {
            counter.innerText = target; 
        }
    };
    updateCounter();
});