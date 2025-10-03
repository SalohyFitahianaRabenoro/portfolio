document.addEventListener('DOMContentLoaded', () => {
    // Année actuelle pour le footer
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // Gestion du menu de navigation responsive
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const body = document.body;

    navToggle.addEventListener('click', () => {
        body.classList.toggle('nav-open');
    });

    // Ferme le menu lorsque l'on clique sur un lien (pour le mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (body.classList.contains('nav-open')) {
                body.classList.remove('nav-open');
            }
        });
    });

    // Optionnel : Ajout d'une classe au header lors du défilement
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Optionnel : smooth scroll pour les liens d'ancrage
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    document.addEventListener('DOMContentLoaded', function () {
        const form = document.querySelector('.contact-form');
        if (!form) return console.error('Formulaire introuvable (.contact-form)');
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            const subject = 'Nouveau message depuis le site';
            const body = `Nom: ${name}\r\nEmail: ${email}\r\n\r\nMessage:\r\n${message}`;

            const mailto = `mailto:salohyftahiana@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
         // Essayer d'ouvrir le client mail
            const opened = window.open(mailto);
            if (!opened) {
                // fallback si le navigateur bloque l'ouverture
                navigator.clipboard?.writeText(body).catch(()=>{});
                alert('Impossible d’ouvrir automatiquement le client mail. Le contenu a été copié dans le presse-papiers. Colle-le dans ton client mail et envoie à salohyftahiana@gmail.com.');
    }
  });
});
});
