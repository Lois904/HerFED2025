// JavaScript Document
console.log("hi");

document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.querySelector('.hamburger');
    const menu = document.querySelector('.mobile-menu');
    const closeBtn = document.querySelector('.close-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        menu.classList.toggle('active');

        const expanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !expanded);
    });

    closeBtn.addEventListener('click', () => {
        hamburger.classList.remove('active');
        menu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', false);

    })
} )


document.addEventListener("DOMContentLoaded", () => {
//functie om het thema in te stellen 


//halloween inschakelen 
const btnHalloween = document.querySelector('#btn-halloween');
const btnNormal = document.querySelector('#btn-normal');

function setTheme(theme) {
    if(theme === 'halloween'){
        document.body.classList.add('halloween');
    } else {
        document.body.classList.remove('halloween');
    }
}

btnHalloween.addEventListener('click', () => setTheme('halloween'));
btnNormal.addEventListener('click', () => setTheme(''));

});

document.addEventListener("DOMContentLoaded", () => {
    const video = document.querySelector(".home-video video");
    const btn = document.getElementById("homeVideo");

    if (video && btn) {
        btn.addEventListener("click", () => {
            if (video.paused) {
                video.play();
                btn.textContent = "Pauzeer";
            } else {
                video.pause();
                btn.textContent = "Speel af";
            }
        });
    }
});


const buttons = document.querySelectorAll('.font-controls button');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {

        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const size = btn.getAttribute('data-size');
        if(size === "small") {
            document.documentElement.style.fontSize = "14px";
        }
        
        else if(size === "large") {
            document.documentElement.style.fontSize = "20px";
        }

        else {
            document.documentElement.style.fontSize = "16px";
        }

        localStorage.setItem("fontSize", document.documentElement.style.fontSize);
    });
});

const inputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
inputs.forEach((input) => {
    input.addEventListener('blur', () => {
        if (!input.checkValidity()) {
            input.classList.add('invalid');
        } else  {
            input.classList.remove('invalid');
        }
    });
});



































  







