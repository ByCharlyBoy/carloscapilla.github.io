const translations = {
    es: {
    brand: "CC / PORTAFOLIO",
    nav_home: "Inicio",
    nav_work: "Proyectos",
    nav_about: "Sobre mí",
    nav_skills: "Habilidades",
    nav_contact: "Contacto",
    eyebrow: "DESARROLLO / DISEÑO DE VIDEOJUEGOS",
    role: "Desarrollador de videojuegos",
    bio_short: "Diseño y desarrollo experiencias interactivas, desde mecánicas de gameplay hasta prototipos jugables.",
    btn_work: "Explorar proyectos",
    btn_about: "Descargar CV",
    sec_work: "01 / PROYECTOS SELECCIONADOS",
    work_title: "De ideas a experiencias.",
    work_subtitle: "Una selección de proyectos de gameplay, sistemas y colaboración.",
    img_placeholder: "IMAGEN DEL PROYECTO / POR AÑADIR",
    link_placeholder: "Enlace del proyecto / por añadir",
    p1_meta: "Gameplay Design · Programación · Sistemas de combate",
    p1_desc: "Diseño de gameplay y programación centrados en sistemas de combate.",
    p2_meta: "Gameplay Design · Programación · Sistemas de puzles",
    p2_desc: "Diseño de gameplay y programación centrados en sistemas de puzles.",
    p3_meta: "Puzzle Design · Implementación en gameplay",
    p3_desc: "Diseño de puzles e implementación de gameplay en Unreal Engine.",
    p4_meta: "Game Design · Programación · Iteración",
    p4_desc: "Diferentes proyectos creados en distintos Game Jams.",
    p5_meta: "Producción · Dirección · Desarrollo",
    p5_desc: "Proyectos en los que participo de forma independiente.",
    sec_about: "02 / SOBRE MÍ",
    about_title: "Curiosidad por mejorar día con día",
    about_desc: "Profesional con formación en desarrollo de proyectos tecnológicos y experiencia práctica en trabajo en equipo, resolución de problemas y atención a las necesidades de clientes y usuarios. Adaptable a distintas herramientas, procesos y entornos de trabajo; con gusto por brindar un servicio cercano y proactivo.",
    sec_skills: "03 / HABILIDADES",
    skills_title: "Las herramientas detrás del juego.",
    skill_design: "Gameplay Mechanics · Level Design · Puzzle Design · Game Systems · Prototyping",
    skill_prog_title: "Programación",
    skill_programming: "Unity · Unreal Engine · Godot · C# · Blueprints · Documentación Técnica · HTML / CSS / JS",
    skill_tools_title: "Herramientas",
    skill_tools: "Git · Trello · Jira · Google Sheets · Office · Canva",
    sec_contact: "04 / CONTACTO",
    contact_title: "Hagamos algo que se pueda jugar.",
    contact_desc: "¿Tienes un proyecto en mente? Hablemos.",
    contact_btn: "Contactar"
}, 
    en: {
    brand: "CC / PORTFOLIO",
    nav_home: "Home",
    nav_work: "Projects",
    nav_about: "About",
    nav_skills: "Skills",
    nav_contact: "Contact",
    eyebrow: "GAME DEVELOPMENT / DESIGN",
    role: "Game Developer",
    bio_short: "I design and develop interactive experiences, from gameplay mechanics to playable prototypes.",
    btn_work: "Explore projects",
    btn_about: "About me",
    sec_work: "01 / SELECTED PROJECTS",
    work_title: "From ideas to experiences.",
    work_subtitle: "A selection of gameplay, systems, and collaborative projects.",
    img_placeholder: "PROJECT IMAGE / TO BE ADDED",
    link_placeholder: "Project link / to be added",
    p1_meta: "Gameplay Design · Programming · Combat systems",
    p1_desc: "Gameplay design and programming focused on combat systems.",
    p2_meta: "Gameplay Design · Programming · Puzzle systems",
    p2_desc: "Gameplay design and programming focused on puzzle systems.",
    p3_meta: "Puzzle Design · Gameplay implementation",
    p3_desc: "Puzzle design and gameplay implementation in Unreal Engine.",
    p4_meta: "Game Design · Programming · Iteration",
    p4_desc: "Different projects built across multiple Game Jams.",
    p5_meta: "Production · Direction · Development",
    p5_desc: "Projects I contribute to independently.",
    sec_about: "02 / ABOUT ME",
    about_title: "Curiosity to improve every day",
    about_desc: "Professional trained in technology project development with hands-on experience in teamwork, problem solving, and addressing client and user needs. Adaptable to different tools, processes, and work environments, focused on providing approachable and proactive support.",
    sec_skills: "03 / SKILLS",
    skills_title: "The tools behind the game.",
    skill_design: "Gameplay Mechanics · Level Design · Puzzle Design · Game Systems · Prototyping",
    skill_prog_title: "Programming",
    skill_programming: "Unity · Unreal Engine · Godot · C# · Blueprints · Technical Documentation · HTML / CSS / JS",
    skill_tools_title: "Tools",
    skill_tools: "Git · Trello · Jira · Google Sheets · Office · Canva",
    sec_contact: "04 / CONTACT",
    contact_title: "Let's make something playable.",
    contact_desc: "Have a project in mind? Let's talk.",
    contact_btn: "Get in touch"
    }
}; 

const langButtons = document.querySelectorAll(".lang-switch button");

function setLanguage(lang) {
    if (!translations[lang]) return;

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  langButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setLanguage(btn.dataset.lang);
  });
});

// Arranca siempre en español con el botón ES marcado como activo
setLanguage("es");
