// 1. Efecto Sticky para la barra de navegación
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 2. Animación de "Fade In" al hacer scroll en la página
// Esto le da a tu portafolio un toque muy premium
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // El elemento aparecerá cuando el 15% sea visible
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Deja de observar el elemento una vez que ya apareció
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Seleccionamos todos los elementos con la clase fade-in y los observamos
document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});