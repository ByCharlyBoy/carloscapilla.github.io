const translations = {
    es: {
        brand: "CC / PORTAFOLIO",
        nav_home: "Inicio", 
        nav_work: "Proyectos",
        nav_about: "Sobre mí",
        nav_skills: "Habilidades",
        nav_contact: "Contacto",
        eyebrow: "DESARROLLO / DISEÑO DE VIDEOJUEGOS",
        role: "Desarrollador de Videojuegos",
        bio_short: "Diseño y desarrollo experiencias interactivas, desde mecánicas de gameplay hasta prototipos jugables.",
        btn_work: "Explorar proyectos",
        btn_about: "Sobre mí",
        sec_work: "01 / PROYECTOS SELECCIONADOS",
        work_title: "De ideas a experiencias.",
        p1_desc: "Diseño de gameplay y programación centrados en sistemas de combate."

}, 
    en: {
        brand: "CC / PORTFOLIO",
        nav_home: "Home",
        nav_work: "Work",
        nav_about: "About", 
        nav_skills: "Skills",
        nav_contact: "Contact",
        eyebrow: "GAME DEVELOPMENT / DESIGN",
        role: "Game Developer",
        bio_short: "I design and develop interactive experiences, from gameplay mechanics to playable prototypes.",
        btn_work: "Explore my work",
        btn_about: "About me",
        sec_work: "01 / SELECTED PROJECTS",
        work_title: "Ideas into interaction.",
        p1_desc: "Gameplay design and programming focused on combat systems."
    }
}; 

const buttons = document.querySelectorAll(".lang-switch button");

function setLanguage(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    buttons.forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
}

buttons.forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});
