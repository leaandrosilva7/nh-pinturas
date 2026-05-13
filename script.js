gsap.registerPlugin(ScrollTrigger);

const header = document.querySelector("header");

const menuToggle = document.getElementById("menu-toggle");
const navList = document.getElementById("nav-list");

menuToggle.addEventListener("click", () => {
    navList.classList.toggle("active");
    menuToggle.classList.toggle("open");
});


// Mudança do header ao scroll
window.addEventListener("scroll", () => {
    if (window.scrollY > 150) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// Animação do hero na carga da página
window.addEventListener("load", () => {

    gsap.set(".hero-title, .hero-subtitle, .hero-cta", {
        opacity: 0,
        y: 60
    });

    const tl = gsap.timeline();

    tl
        // Intro
        .to(".layer-1", {
            xPercent: -100,
            duration: 0.9,
            ease: "power4.inOut"
        })
        .to(".layer-2", {
            xPercent: -100,
            duration: 0.9,
            ease: "power4.inOut"
        }, "-=0.7")

        // Zoom do hero
        .to(".hero-section", {
            scale: 1,
            duration: 2,
            ease: "power1.out"
        }, "-=1.5")

        // Conteúdo do hero
        .to(".hero-title", {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=0.4")
        .to(".hero-subtitle", {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out"
        }, "-=0.5")
        .to(".hero-cta", {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out"
        }, "-=0.6");
});

// Animação do título e texto da seção
gsap.from(".header-services p, .header-services h1", {
    scrollTrigger: {
        trigger: ".services-section",
        start: "top 80%", // ajusta quando começa
    },
    opacity: 0,
    y: 40,
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.2 // anima primeiro o <p>, depois o <h1>
});

// Animação dos cards
gsap.from(".service-card", {
    scrollTrigger: {
        trigger: ".services-section",
        start: "top 50%",
    },
    opacity: 0,
    y: 60,
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.2,
    delay: 0.3 // espera o título/descrição aparecerem
});

gsap.utils.toArray(".about-text").forEach((text) => {
    gsap.from(text.children, {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
            trigger: text,
            start: "top 80%",
        }
    });
});

document.querySelectorAll(".cta-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const mensagem = "Olá! Gostaria de solicitar um orçamento para seus serviços. Fico no aguardo para alinharmos detalhes como valores, prazos e disponibilidade. Obrigado!";
        const url = `https://wa.me/5521981859985?text=${encodeURIComponent(mensagem)}`;
        window.open(url, "_blank");
    });
});