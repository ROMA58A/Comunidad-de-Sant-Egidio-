// Espera a que el documento HTML esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {

    // 1. INICIALIZAR ANIMACIONES (AOS)
    // ------------------------------------------------
    AOS.init({
        duration: 700,
        easing: 'ease-out-cubic',
        once: true,
        offset: 50,
    });


    // 2. INICIALIZAR CARRUSEL DE TESTIMONIOS (Swiper.js)
    // ------------------------------------------------
    const testimonialSwiper = new Swiper('.testimonial-slider', {
        slidesPerView: 1,
        spaceBetween: 20,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        loop: true,
        breakpoints: {
            768: {
                slidesPerView: 2,
                spaceBetween: 30
            }
        }
    });


    // 3. CONTROL DEL MENÚ MÓVIL
    // ------------------------------------------------
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    mobileNavToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });

    // Clic en enlaces del menú cierra el menú móvil
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });


    // 4. CONTROL DEL BOTÓN "VOLVER ARRIBA"
    // ------------------------------------------------
    const backToTopButton = document.querySelector('.back-to-top');
    const toggleBackToTop = () => {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('active');
        } else {
            backToTopButton.classList.remove('active');
        }
    };
    window.addEventListener('scroll', toggleBackToTop);


    // 5. ===== NUEVO: LÓGICA DEL MODO OSCURO =====
    // ------------------------------------------------
    const themeSwitch = document.querySelector('#theme-switch');
    const body = document.body;
    
    // Función para aplicar el tema
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            body.classList.add('dark-mode');
            themeSwitch.checked = true;
        } else {
            body.classList.remove('dark-mode');
            themeSwitch.checked = false;
        }
    };

    // Mirar si hay un tema guardado en localStorage
    let currentTheme = localStorage.getItem('theme');

    // Si no hay tema guardado, revisar preferencia del sistema
    if (!currentTheme) {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        currentTheme = prefersDark ? 'dark' : 'light';
    }

    // Aplicar el tema al cargar la página
    applyTheme(currentTheme);

    // Añadir el 'listener' al interruptor
    themeSwitch.addEventListener('change', function() {
        if (this.checked) {
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }
    });

});

