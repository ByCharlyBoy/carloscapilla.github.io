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
    bio_short:
      "Diseño y desarrollo experiencias interactivas, desde mecánicas de gameplay hasta prototipos jugables.",
    btn_about: "Acerca de mí",
    btn_cv: "Descargar CV",

    sec_work: "01 / PROYECTOS SELECCIONADOS",
    work_title: "De ideas a experiencias.",
    work_subtitle:
      "Una selección de proyectos de gameplay, sistemas y colaboración.",
    img_placeholder: "IMAGEN DEL PROYECTO / POR AÑADIR",
    link_placeholder: "Enlace del proyecto / por añadir",
    p1_meta: "Gameplay Design · Programación · Sistemas de combate",
    p1_desc:
      "Diseño de gameplay y programación centrados en sistemas de combate.",
    p2_meta: "Gameplay Design · Programación · Sistemas de puzles",
    p2_desc:
      "Diseño de gameplay y programación centrados en sistemas de puzles.",
    p3_meta: "Puzzle Design · Implementación en gameplay",
    p3_desc: "Diseño de puzles e implementación de gameplay en Unreal Engine.",
    p4_meta: "Game Design · Programación · Iteración",
    p4_desc: "Diferentes proyectos creados en distintos Game Jams.",
    p5_meta: "Producción · Dirección · Desarrollo",
    p5_desc: "Proyectos en los que participo de forma independiente.",

    sec_about: "02 / SOBRE MÍ",
    about_title: "Curiosidad por mejorar día con día",
    about_desc:
      "Profesional con formación en desarrollo de proyectos tecnológicos y experiencia práctica en trabajo en equipo, resolución de problemas y atención a las necesidades de clientes y usuarios. Adaptable a distintas herramientas, procesos y entornos de trabajo; con gusto por brindar un servicio cercano y proactivo.",

    //Carrusel de habilidades
    sec_skills: "03 / HABILIDADES",
    skills_title: "Las herramientas detrás del juego.",
    skill_prog_title: "Programación",
    skill_programming:
      "Unity · Unreal Engine · Godot · C# · Blueprints · Documentación Técnica · HTML / CSS / JS",
    skill_design_title: "Game Design",
    skill_design:
      "Gameplay Mechanics · Level Design · Puzzle Design · Game Systems · Prototyping",
    skill_tools_title: "Herramientas",
    skill_tools: "Git · Trello · Jira · Google Sheets · Office · Canva",
    skill_3d_title: "3D & Prototipado",
    skill_3d:
      "Shapr3D · Blockout de niveles · Modelado básico · Prototipado rápido de mecánicas",
    skill_qa_title: "QA & Testing",
    skill_qa:
      "Pruebas funcionales · Reporte de bugs · Balance de mecánicas · Pruebas de usabilidad",
    skill_soft_title: "Colaboración",
    skill_soft:
      "Trabajo en equipo · Resolución de problemas · Comunicación técnica · Adaptabilidad",
    skill_languages_title: "Idioma",
    skill_languages: "Español (Nativo) · Inglés (Intermedio)",

    //Contacto
    sec_contact: "04 / CONTACTO",
    contact_title: "Hagamos algo que se pueda jugar.",
    contact_desc: "¿Tienes un proyecto en mente? Hablemos.",
    contact_btn: "Contactar",
    contact_email: "Correo electrónico",
    contact_profile: "Ver perfil",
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
    bio_short:
      "I design and develop interactive experiences, from gameplay mechanics to playable prototypes.",
    btn_about: "About me",
    btn_cv: "Download CV",

    sec_work: "01 / SELECTED PROJECTS",
    work_title: "From ideas to experiences.",
    work_subtitle:
      "A selection of gameplay, systems, and collaborative projects.",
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
    about_desc:
      "Professional trained in technology project development with hands-on experience in teamwork, problem solving, and addressing client and user needs. Adaptable to different tools, processes, and work environments, focused on providing approachable and proactive support.",

    //Skills Carrusel
    sec_skills: "03 / SKILLS",
    skills_title: "The tools behind the game.",
    skill_prog_title: "Programming",
    skill_programming:
      "Unity · Unreal Engine · Godot · C# · Blueprints · Technical Documentation · HTML / CSS / JS",
    skill_tools_title: "Tools",
    skill_design_title: "Game Design",
    skill_design:
      "Gameplay Mechanics · Level Design · Puzzle Design · Game Systems · Prototyping",
    skill_tools: "Git · Trello · Jira · Google Sheets · Office · Canva",
    skill_3d_title: "3D & Prototyping",
    skill_3d:
      "Shapr3D · Level blockout · Basic modeling · Rapid mechanic prototyping",
    skill_qa_title: "QA & Testing",
    skill_qa:
      "Functional testing · Bug reporting · Mechanic balancing · Usability testing",
    skill_soft_title: "Collaboration",
    skill_soft:
      "Teamwork · Problem solving · Technical communication · Adaptability",
    skill_languages_title: "Language",
    skill_languages: " Spanish (Native) · English (Intermediate)",

    //Contact
    sec_contact: "04 / CONTACT",
    contact_title: "Let's make something playable.",
    contact_desc: "Have a project in mind? Let's talk.",
    contact_btn: "Get in touch",
    contact_email: "Email",
    contact_profile: "View profile",
  },
};

/* Idioma */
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

// Arranca siempre en español
setLanguage("es");

/* Carrusel de habilidades */
const skillsTrack = document.getElementById("skills-track");
const prevBtn = document.getElementById("skills-prev");
const nextBtn = document.getElementById("skills-next");
const dotsContainer = document.getElementById("skills-dots");

if (skillsTrack && prevBtn && nextBtn && dotsContainer) {
  const originalCards = Array.from(skillsTrack.children);
  const totalReal = originalCards.length;
  const TRANSITION = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)";

  let visibleCount = 0;
  let currentIndex = 0;
  let isTransitioning = false;

  function getVisibleCount() {
    if (window.innerWidth <= 640) return 1;
    if (window.innerWidth <= 960) return 2;
    return 3;
  }

  function renderDots() {
    const activeReal =
      (((currentIndex - visibleCount) % totalReal) + totalReal) % totalReal;
    dotsContainer.innerHTML = "";
    for (let i = 0; i < totalReal; i++) {
      const dot = document.createElement("span");
      dot.className = "carousel-dot" + (i === activeReal ? " active" : "");
      dotsContainer.appendChild(dot);
    }
  }

  function moveTrack(animate = true) {
    const firstCard = skillsTrack.children[0];
    if (!firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(skillsTrack).gap) || 0;

    skillsTrack.style.transition = animate ? TRANSITION : "none";
    skillsTrack.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;
    renderDots();
  }

  function buildCarousel() {
    visibleCount = getVisibleCount();

    // Limpia clones anteriores si cambió el tamaño de pantalla
    skillsTrack
      .querySelectorAll("[data-clone='true']")
      .forEach((el) => el.remove());

    // Clona las últimas tarjetas al inicio
    const tailClones = originalCards.slice(-visibleCount).map((card) => {
      const clone = card.cloneNode(true);
      clone.dataset.clone = "true";
      clone.setAttribute("aria-hidden", "true");
      return clone;
    });

    // Clona las primeras tarjetas al final
    const headClones = originalCards.slice(0, visibleCount).map((card) => {
      const clone = card.cloneNode(true);
      clone.dataset.clone = "true";
      clone.setAttribute("aria-hidden", "true");
      return clone;
    });

    tailClones.reverse().forEach((clone) => skillsTrack.prepend(clone));
    headClones.forEach((clone) => skillsTrack.append(clone));

    currentIndex = visibleCount;
    isTransitioning = false;
    moveTrack(false);
  }

  function step(direction) {
    if (isTransitioning) return;
    isTransitioning = true;
    currentIndex += direction;
    moveTrack(true);
  }

  skillsTrack.addEventListener("transitionend", (e) => {
    if (e.target !== skillsTrack || e.propertyName !== "transform") return;

    if (currentIndex >= totalReal + visibleCount) {
      currentIndex -= totalReal;
      moveTrack(false);
    } else if (currentIndex < visibleCount) {
      currentIndex += totalReal;
      moveTrack(false);
    }

    // Fuerza el reflujo antes de permitir el siguiente clic
    void skillsTrack.offsetWidth;
    isTransitioning = false;
  });

  prevBtn.addEventListener("click", () => step(-1));
  nextBtn.addEventListener("click", () => step(1));

  window.addEventListener("resize", () => {
    if (getVisibleCount() !== visibleCount) {
      buildCarousel();
    } else {
      moveTrack(false);
    }
  });

  buildCarousel();
}
