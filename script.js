gsap.registerPlugin(ScrollTrigger);

// Entrance Animation
const tl = gsap.timeline();

tl.from(".sphere", {
    duration: 1,
    y: 100,
    opacity: 0,
    stagger: 0.1,
    ease: "power3.out"
})
    .from(".ring", {
        duration: 1,
        rotation: 180,
        opacity: 0,
        scale: 0.5,
        ease: "power2.out"
    }, "-=0.8")
    .from(".glass-nav", {
        duration: 0.8,
        y: -50,
        opacity: 0,
        ease: "power2.out"
    }, "-=0.6")
    .from(".hero-panel", {
        duration: 1,
        x: 100,
        opacity: 0,
        backdropFilter: "blur(0px)",
        ease: "power3.out"
    }, "-=0.8");

// Mouse Parallax Effect
document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    gsap.to(".sphere-1", {
        x: x * 20,
        y: y * 20,
        duration: 1
    });

    gsap.to(".sphere-2", {
        x: x * -15,
        y: y * -15,
        duration: 1
    });

    gsap.to(".sphere-3", {
        x: x * 10,
        y: y * 10,
        duration: 1
    });

    gsap.to(".ring", {
        rotation: x * 10,
        duration: 1
    });
});

// Scroll Animations
gsap.utils.toArray(".content-section").forEach(section => {
    gsap.from(section.querySelector(".glass-card"), {
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
