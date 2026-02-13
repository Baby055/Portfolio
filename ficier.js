const navLinks = document.querySelectorAll('.nav-links a[data-section]');
const burger = document.querySelector('.burger');
const navMenu = document.querySelector('.nav-links');
const sections = document.querySelectorAll('.panel');

const langSelector = document.querySelector('.lang-selector');

const I18N = {
    fr: {
        title: "Sombin'ny Aina | Portfolio",
        nav_home: "Accueil",
        nav_about: "À propos",
        nav_skills: "Compétences",
        nav_portfolio: "Portfolio",
        nav_contact: "Contact",

        home_slogan: "Eat | Code | Sleep",
        home_subtitle: "Développement · Cybersécurité · Innovation",
        home_cta: "Me contacter",

        about_label: "À PROPOS",
        about_title: "Étudiant en Technologie",
        about_p1:
            "Étudiant en 2ème de Licence, passionné par la technologie et la programmation. Je recherche un stage ou une alternance pour mettre en pratique mes connaissances et contribuer à des projets innovants.",
        about_p2:
            "Originaire d'Antananarivo (Madagascar), je combine une solide formation académique en langues (LEA - Langues Étrangères Appliquées) avec une passion grandissante pour le développement web et la cybersécurité.",
        about_hire: "Recrutez-moi",
        about_cv: "Télécharger mon CV",

        skills_label: "COMPÉTENCES",
        skills_title: "Ce que je maîtrise",
        skills_desc:
            "Passionné par le développement web et la cybersécurité, je maîtrise plusieurs langages de programmation et outils modernes. J'ai travaillé sur divers projets académiques et formations pour développer mes compétences techniques.",
        skills_tab_skills: "Compétences",
        skills_tab_tools: "Outils",

        tool_cmd: "CMD",
        tool_powershell: "PowerShell",
        tool_cyber: "Cybersécurité",
        tool_ngrok: "ngrok",
        tool_thefatrat: "TheFatRat",
        tool_set: "SET (Social Engineering Toolkit)",
        tool_zphisher: "Zphisher",

        portfolio_label: "RÉALISATIONS",
        portfolio_title: "Portfolio",
        portfolio_quote:
            "\"La technologie est au service de l'innovation. Chaque projet est une opportunité d'apprendre et de créer quelque chose de nouveau.\"",
        portfolio_featured_title: "Projet académique",
        portfolio_featured_year: "2024",
        work_1_title: "Projet web",
        work_1_desc: "Développement front-end",
        work_2_title: "Application",
        work_2_desc: "JavaScript & Python",
        work_3_title: "Formation",
        work_3_desc: "Cybersécurité (CTF)",
        work_4_title: "Exposé",
        work_4_desc: "Présentation académique",
        work_5_title: "Scoutisme",
        work_5_desc: "Leadership & animation",
        work_6_title: "Bénévolat",
        work_6_desc: "Actions citoyennes",

        contact_label: "CONTACT",
        contact_title_html: "Un projet en tête ?<br>Envoyez-moi un message",
        contact_intro:
            "Contactez-moi et faites-moi savoir comment je peux vous aider. Remplissez le formulaire et je vous répondrai dès que possible.",
        contact_address_label: "Adresse :",
        contact_phone_label: "Téléphone :",
        contact_email_label: "Email :",

        form_name: "Nom",
        form_name_ph: "ex : Sombin'ny Aina",
        form_email: "Email",
        form_email_ph: "ex : votre@email.com",
        form_phone: "Téléphone",
        form_phone_ph: "Numéro de téléphone",
        form_message: "Message",
        form_message_ph: "Écrivez votre message...",
        form_send: "Envoyer",

        alert_sent: (name, email) =>
            `Merci ${name} ! Votre message a été envoyé. Je vous répondrai bientôt à ${email}`,
        alert_missing: "Veuillez remplir tous les champs requis.",
        alert_cv: "Téléchargement du CV... (Fonctionnalité à implémenter)"
    },
    en: {
        title: "Sombin'ny Aina | Portfolio",
        nav_home: "Home",
        nav_about: "About",
        nav_skills: "Skills",
        nav_portfolio: "Portfolio",
        nav_contact: "Contact",

        home_slogan: "Eat | Code | Sleep",
        home_subtitle: "Development · Cybersecurity · Innovation",
        home_cta: "Get in touch",

        about_label: "ABOUT ME",
        about_title: "Technology Student",
        about_p1:
            "Second-year undergraduate student, passionate about technology and programming. I’m looking for an internship or apprenticeship to put my knowledge into practice and contribute to innovative projects.",
        about_p2:
            "Originally from Antananarivo (Madagascar), I combine a strong academic background in languages (Applied Foreign Languages) with a growing passion for web development and cybersecurity.",
        about_hire: "Hire me",
        about_cv: "Download CV",

        skills_label: "MY SKILLS",
        skills_title: "What I know",
        skills_desc:
            "Passionate about web development and cybersecurity, I work with multiple programming languages and modern tools. I’ve completed academic projects and trainings to strengthen my technical skills.",
        skills_tab_skills: "Skills",
        skills_tab_tools: "Tools",

        tool_cmd: "CMD",
        tool_powershell: "PowerShell",
        tool_cyber: "Cybersecurity",
        tool_ngrok: "ngrok",
        tool_thefatrat: "TheFatRat",
        tool_set: "SET (Social Engineering Toolkit)",
        tool_zphisher: "Zphisher",

        portfolio_label: "MY WORKS",
        portfolio_title: "Portfolio",
        portfolio_quote:
            "\"Technology powers innovation. Every project is an opportunity to learn and create something new.\"",
        portfolio_featured_title: "Academic project",
        portfolio_featured_year: "2024",
        work_1_title: "Web project",
        work_1_desc: "Front-end development",
        work_2_title: "Application",
        work_2_desc: "JavaScript & Python",
        work_3_title: "Training",
        work_3_desc: "Cybersecurity (CTF)",
        work_4_title: "Talk",
        work_4_desc: "Academic presentation",
        work_5_title: "Scouting",
        work_5_desc: "Leadership & facilitation",
        work_6_title: "Volunteering",
        work_6_desc: "Community actions",

        contact_label: "CONTACT",
        contact_title_html: "Got a project?<br>Drop me a message",
        contact_intro:
            "Contact me and let me know how I can help. Fill out the form and I’ll get back to you as soon as possible.",
        contact_address_label: "Address:",
        contact_phone_label: "Phone:",
        contact_email_label: "Email:",

        form_name: "Name",
        form_name_ph: "e.g. Sombin'ny Aina",
        form_email: "Email",
        form_email_ph: "e.g. you@email.com",
        form_phone: "Phone",
        form_phone_ph: "Phone number",
        form_message: "Message",
        form_message_ph: "Write your message...",
        form_send: "Send",

        alert_sent: (name, email) =>
            `Thanks ${name}! Your message was sent. I'll get back to you soon at ${email}.`,
        alert_missing: "Please fill in all required fields.",
        alert_cv: "Downloading CV... (Feature to implement)"
    }
};

function normalizeLang(lang) {
    if (!lang) return "fr";
    const lower = String(lang).toLowerCase();
    if (lower.startsWith("en")) return "en";
    return "fr";
}

function applyI18n(lang) {
    const chosen = normalizeLang(lang);
    const dict = I18N[chosen] || I18N.fr;

    document.documentElement.lang = chosen;
    document.title = dict.title || document.title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        const value = dict[key];
        if (typeof value === "string") el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const key = el.getAttribute("data-i18n-html");
        const value = dict[key];
        if (typeof value === "string") el.innerHTML = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        const value = dict[key];
        if (typeof value === "string") el.setAttribute("placeholder", value);
    });

    if (langSelector) langSelector.value = chosen;
    localStorage.setItem("lang", chosen);
}

function initLanguage() {
    const saved = localStorage.getItem("lang");
    if (saved) return normalizeLang(saved);
    return normalizeLang(navigator.language || navigator.userLanguage || "fr");
}

function scrollToSection(sectionId) {
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70; // Compenser la navbar
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
    
    if (navMenu) navMenu.classList.remove('active');
    if (burger) burger.classList.remove('active');
}

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = link.getAttribute('data-section');
        if (sectionId) scrollToSection(sectionId);
    });
});

document.querySelectorAll('[data-section], a[href^="#"]').forEach(el => {
    if (el.closest('.nav-links')) return;
    
    el.addEventListener('click', (e) => {
        if (el.tagName === 'A') {
            const href = el.getAttribute('href');
            const sectionId = el.getAttribute('data-section') || (href && href.startsWith('#') ? href.substring(1) : null);
            
            if (sectionId && document.getElementById(sectionId)) {
                e.preventDefault();
                scrollToSection(sectionId);
            }
        }
    });
});

function updateActiveSection() {
    const scrollPosition = window.scrollY + 100;

    const sectionLabels = document.querySelectorAll('.section-label');
    sectionLabels.forEach(label => label.classList.remove('active'));

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            // Mettre à jour le lien actif dans la nav
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === sectionId) {
                    link.classList.add('active');
                }
            });

            const label = section.querySelector('.section-label');
            if (label) {
                label.classList.add('active');
            }
        }
    });
}

let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            updateActiveSection();
            ticking = false;
        });
        ticking = true;
    }
});

const homeImageWrapper = document.querySelector('.home-image-wrapper');
const homeBackgroundImage = document.querySelector('.home-background-image');

if (homeImageWrapper && homeBackgroundImage) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const homeSection = document.getElementById('home');
        
        if (homeSection) {
            const homeTop = homeSection.offsetTop;
            const homeHeight = homeSection.offsetHeight;
            const scrollProgress = scrolled / (homeTop + homeHeight);
            
            if (scrolled <= homeTop + homeHeight) {
                const parallaxValue = scrolled * 0.5;
                homeBackgroundImage.style.transform = `translateY(${parallaxValue}px) scale(1.1)`;
                
                const opacity = Math.max(0.6, 1 - scrollProgress * 0.4);
                homeImageWrapper.style.opacity = opacity;
            }
        }
    }, { passive: true });
}

if (burger && navMenu) {
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabId = button.getAttribute('data-tab');
        
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        button.classList.add('active');
        
        const targetContent = document.getElementById(`${tabId}-content`);
        if (targetContent) {
            targetContent.classList.add('active');
        }
    });
});

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 50);
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-icon, .portfolio-card, .contact-item, .about-photo').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});

document.querySelectorAll('.portfolio-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05) translateY(0)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) translateY(0)';
    });
});

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const phone = contactForm.querySelector('input[type="tel"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        if (name && email && message) {
            const lang = normalizeLang(localStorage.getItem("lang") || "fr");
            const dict = I18N[lang] || I18N.fr;
            alert(dict.alert_sent(name, email));
            contactForm.reset();
        } else {
            const lang = normalizeLang(localStorage.getItem("lang") || "fr");
            const dict = I18N[lang] || I18N.fr;
            alert(dict.alert_missing);
        }
    });
}

const downloadBtn = document.querySelector('.btn-download');
if (downloadBtn) {
    downloadBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const lang = normalizeLang(localStorage.getItem("lang") || "fr");
        const dict = I18N[lang] || I18N.fr;
        alert(dict.alert_cv);
    });
}

const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-mode');
} else {
    body.classList.remove('light-mode');
}

if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        
        if (body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
        } else {
            localStorage.setItem('theme', 'dark');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    applyI18n(initLanguage());

    if (langSelector) {
        langSelector.addEventListener("change", () => {
            applyI18n(langSelector.value);
        });
    }

    updateActiveSection();
    
    const homeSection = document.getElementById('home');
    if (homeSection) {
        const homeContent = homeSection.querySelector('.home-content');
        if (homeContent) {
            homeContent.style.opacity = '0';
            homeContent.style.transform = 'translateY(30px)';
            setTimeout(() => {
                homeContent.style.transition = 'opacity 1s ease, transform 1s ease';
                homeContent.style.opacity = '1';
                homeContent.style.transform = 'translateY(0)';
            }, 100);
        }
    }
});
