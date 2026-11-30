// ========================================
// BACKGROUND TYPOGRAPHY
// ========================================

const background = document.querySelector(".background-pattern");

const wrapper = document.createElement("div");

wrapper.className = "pattern-wrapper";

for (let i = 0; i < 45; i++) {
  const row = document.createElement("div");

  row.className = "pattern-row";

  row.textContent = "RHEA MAE BOLO ✦ ".repeat(12);

  wrapper.appendChild(row);
}

background.appendChild(wrapper);

// ========================================
// LIGHT AND DARK MODE
// ========================================

const themeToggle = document.getElementById("theme-toggle");

const sidebarTheme = document.getElementById("sidebar-theme");

const themeButtons = [themeToggle, sidebarTheme];

function updateTheme() {
  const isLight = document.body.classList.contains("light-mode");

  themeButtons.forEach(function (button) {
    const icon = button.querySelector("i");

    icon.className = isLight ? "fa-solid fa-moon" : "fa-solid fa-sun";

    button.setAttribute(
      "aria-label",
      isLight ? "Switch to dark mode" : "Switch to light mode",
    );
  });
}

// LOAD SAVED THEME

try {
  if (localStorage.getItem("portfolio-theme") === "light") {
    document.body.classList.add("light-mode");
  }
} catch (error) {
  console.warn("Saved theme is unavailable.");
}

updateTheme();

// CHANGE THEME

themeButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    try {
      localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
    } catch (error) {
      console.warn("Theme could not be saved.");
    }

    updateTheme();
  });
});

// ========================================
// NAVIGATION SIDEBAR
// ========================================

const menuToggle = document.getElementById("menu-toggle");

const closeMenuButton = document.getElementById("close-menu");

const navigation = document.getElementById("navigation");

const menuOverlay = document.getElementById("menu-overlay");

const mainContent = document.getElementById("main-content");

const header = document.querySelector(".header");

const socialContainer = document.querySelector(".social-container");

let previousFocus = null;

// OPEN NAVIGATION

function openMenu() {
  if (navigation.classList.contains("open")) return;

  previousFocus = document.activeElement;

  navigation.inert = false;

  navigation.classList.add("open");

  menuOverlay.classList.add("active");

  document.body.classList.add("menu-open");

  mainContent.inert = true;

  header.inert = true;

  socialContainer.inert = true;

  menuToggle.setAttribute("aria-expanded", "true");

  closeMenuButton.focus();
}

// CLOSE NAVIGATION

function closeMenu() {
  navigation.classList.remove("open");

  menuOverlay.classList.remove("active");

  document.body.classList.remove("menu-open");

  mainContent.inert = false;

  header.inert = false;

  socialContainer.inert = false;

  menuToggle.setAttribute("aria-expanded", "false");

  if (previousFocus) {
    previousFocus.focus({
      preventScroll: true,
    });
  }

  navigation.inert = true;
}

// NAVIGATION BUTTON EVENTS

menuToggle.addEventListener("click", openMenu);

closeMenuButton.addEventListener("click", closeMenu);

menuOverlay.addEventListener("click", closeMenu);

// ========================================
// KEYBOARD NAVIGATION
// ========================================

document.addEventListener("keydown", function (event) {
  if (!navigation.classList.contains("open")) return;

  // ESCAPE KEY

  if (event.key === "Escape") {
    closeMenu();
  }

  // KEEP KEYBOARD FOCUS INSIDE NAVIGATION

  if (event.key === "Tab") {
    const focusable = navigation.querySelectorAll(
      "button:not([disabled]), a[href]",
    );

    const first = focusable[0];

    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();

      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();

      first.focus();
    }
  }
});

// ========================================
// NAVIGATION LINKS
// ========================================

const homeNotice = document.getElementById("home-notice");

const navigationLinks = document.querySelectorAll(
  ".navigation-links a.nav-link",
);

navigationLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navigationLinks.forEach(function (item) {
      item.classList.remove("active");
    });

    link.classList.add("active");

    closeMenu();

    homeNotice.textContent = "";
  });
});

// ========================================
// ACTIVE SECTION WHILE SCROLLING
// ========================================

const pageSections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {
  let currentSection = "home";

  pageSections.forEach(function (section) {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop <= window.innerHeight * 0.4) {
      currentSection = section.id;
    }
  });

  navigationLinks.forEach(function (link) {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + currentSection,
    );
  });
}

window.addEventListener("scroll", updateActiveNavigation, { passive: true });

updateActiveNavigation();

// ========================================
// EXPLORE MY PORTFOLIO BUTTON
// ========================================

const discoverButton = document.getElementById("discover-button");

discoverButton.addEventListener("click", function () {
  openMenu();
});

// ========================================
// FLOATING SOCIAL MEDIA DOCK
// ========================================

const dockToggle = document.getElementById("dock-toggle");

const socialDock = document.getElementById("social-dock");

const dockIcon = dockToggle.querySelector("i");

dockToggle.addEventListener("click", function () {
  socialDock.classList.toggle("open");

  const isOpen = socialDock.classList.contains("open");

  socialDock.inert = !isOpen;

  dockIcon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-share-nodes";

  dockToggle.setAttribute("aria-expanded", String(isOpen));
});

// ========================================
// PROJECT DATA
// ========================================

const portfolioProjects = [
  // ====================================
  // PROJECT 01 - UNDERGRADUATE THESIS
  // ====================================

  {
    title: "Solar-Powered Smart Waste Segregation",

    fullTitle:
      "Solar-Powered Smart Waste Segregation Using Raspberry Pi Camera-Based Classification, Servo Sorting, and Web-Based Monitoring",

    category: "UNDERGRADUATE THESIS",

    status: "IN PROGRESS",

    thumbnail: "images/thesis.jpg",

    containImage: true,

    shortDescription:
      "An intelligent waste segregation system featuring AI-based classification, automated sorting, and web-based monitoring.",

    description:
      "This study aims to design, develop, and evaluate a solar-powered smart waste segregation system using Raspberry Pi camera-based image classification, servo-controlled sorting, and web-based bin-level monitoring. The system is designed to automatically classify and segregate biodegradable and non-biodegradable waste while providing real-time monitoring and segregation analytics.",

    images: [
      {
        src: "images/thesis.jpg",
        caption: "Actual Smart Waste Segregation Prototype",
      },
    ],

    objectives: [
      "Design the overall system architecture integrating a Raspberry Pi 4, Raspberry Pi Camera, AI-based image classification, servo-controlled sorting mechanism, two ultrasonic bin-level sensors, green LED status indicator, stuck-item buzzer, solar power subsystem, and web-based monitoring system.",

      "Develop and assess an automated waste segregation bin capable of detecting, classifying, and sorting individual waste items into biodegradable and non-biodegradable categories, including the reliability of directing items into their designated bins.",

      "Implement and evaluate a web-based monitoring system that displays waste classification records, segregation analytics, real-time bin fill levels, device status, and system activity logs.",
    ],

    features: [
      "Solar-Powered System",
      "AI-Based Image Classification",
      "Servo-Controlled Sorting",
      "Ultrasonic Bin-Level Detection",
      "Green LED Status Indicator",
      "Stuck-Item Buzzer Alert",
      "Web-Based Monitoring",
      "Segregation Analytics",
      "System Activity Logs",
      "Real-Time Device Status",
    ],

    technologies: [
      "Raspberry Pi 4",
      "Raspberry Pi Camera",
      "Python",
      "Artificial Intelligence",
      "Image Classification",
      "Servo Motor",
      "Ultrasonic Sensors",
      "Green LED",
      "Buzzer",
      "Solar Power",
      "Web-Based Monitoring",
      "Data Analytics",
      "Embedded Systems",
    ],

    github: "",
    live: "",
  },

  // ====================================
  // PROJECT 02 - SLIDE PUZZLE
  // ====================================

  {
    title: "Loveeeey's Slide Puzzle",

    category: "GAME DEVELOPMENT",

    status: "COMPLETED",

    thumbnail: "images/puzzle3.png",

    containImage: true,

    shortDescription:
      "An interactive 4×4 hexadecimal sliding puzzle game developed using 8086 Assembly Language.",

    description:
      "Loveeeey's Slide Puzzle is an interactive game developed using 8086 Assembly Language in the EMU8086 environment. Players rearrange shuffled hexadecimal tiles into ascending or descending order by moving tiles into an empty space. The project demonstrates low-level programming, logical operations, user input handling, and screen manipulation.",

    images: [
      {
        src: "images/puzzle3.png",
        caption: "Ascending Mode Gameplay",
      },

      {
        src: "images/puzzle1.png",
        caption: "Main Game Menu",
      },

      {
        src: "images/puzzle2.png",
        caption: "Ascending Mode Loading Screen",
      },

      {
        src: "images/puzzle4.png",
        caption: "Descending Mode Loading Screen",
      },

      {
        src: "images/puzzle5.png",
        caption: "Descending Mode Gameplay",
      },
    ],

    features: [
      "Interactive 4×4 Sliding Puzzle",
      "Ascending Game Mode",
      "Descending Game Mode",
      "Shuffled Hexadecimal Tiles",
      "Color-Coded Interface",
      "Loading Progress Bar",
      "Move Counting",
      "Game Completion Detection",
      "Replay and Quit Options",
    ],

    technologies: [
      "8086 Assembly Language",
      "EMU8086",
      "BIOS Interrupts",
      "DOS Interrupts",
      "Game Logic",
      "Low-Level Programming",
    ],

    github: "https://github.com/porphynest/slide-puzzle",
    live: "",
  },

  // ====================================
  // PROJECT 03 - KUROMI
  // ====================================

  {
    title: "Your Playful Kuromi",

    category: "GRAPHICS PROGRAMMING",

    status: "COMPLETED",

    thumbnail: "images/kuromi.png",

    containImage: true,

    shortDescription:
      "A creative pixel-art representation of Kuromi rendered using 8086 Assembly Language.",

    description:
      "Your Playful Kuromi is a graphics programming project developed using 8086 Assembly Language in EMU8086. It recreates the Kuromi character through colored blocks, precise screen coordinates, and BIOS video interrupts, demonstrating how low-level programming instructions can produce creative visual designs.",

    images: [
      {
        src: "images/kuromi.png",
        caption: "Kuromi Pixel Art in EMU8086",
      },
    ],

    features: [
      "Kuromi-Inspired Pixel Art",
      "Color Manipulation",
      "Background Customization",
      "Coordinate-Based Rendering",
      "BIOS Video Interrupts",
      "Text Display and Positioning",
    ],

    technologies: [
      "8086 Assembly Language",
      "EMU8086",
      "BIOS Interrupts",
      "DOS Interrupts",
      "Pixel Art",
      "Graphics Programming",
    ],

    github: "https://github.com/Porphynest/kuromi-pixel-art",
    live: "",
  },

  // ====================================
  // PROJECT 04 - SMART DUSTPAN
  // ====================================

  {
    title: "Eco-Friendly Smart Dustpan",

    fullTitle: "Eco-Friendly Smart Dustpan with Solar-Powered Charging",

    category: "3D MODELING & PRODUCT DESIGN",

    status: "COMPLETED DESIGN",

    thumbnail: "images/dustpan3.png",

    containImage: true,

    shortDescription:
      "A conceptual 3D design of a solar-powered cleaning device created using AutoCAD.",

    description:
      "The Eco-Friendly Smart Dustpan with Solar-Powered Charging is a conceptual product design created using AutoCAD. It combines a sweeping brush, solar panel, control switch, charging port, and wheels into a convenient cleaning device. The project demonstrates technical drafting, 3D visualization, product design, and renewable energy integration.",

    images: [
      {
        src: "images/dustpan.png",
        caption: "Smart Dustpan Technical Drawing",
      },
      {
        src: "images/dustpan2.png",
        caption: "3D Front Perspective",
      },
      {
        src: "images/dustpan3.png",
        caption: "3D Isometric View",
      },
      {
        src: "images/dustpan4.png",
        caption: "Right Side Perspective",
      },
      {
        src: "images/dustpan5.png",
        caption: "Rear Perspective",
      },
    ],

    features: [
      "Integrated Solar Panel",
      "Sweeping Brush Mechanism",
      "Ergonomic Handle",
      "Control Panel and Switch",
      "Charging Port",
      "Wheels for Mobility",
      "Isometric Drawing",
      "Orthographic Views",
    ],

    technologies: [
      "AutoCAD",
      "3D Modeling",
      "Computer-Aided Drafting",
      "Technical Drawing",
      "Product Design",
      "Orthographic Projection",
      "Isometric Drawing",
    ],

    github: "https://github.com/Porphynest/smart-dustpan",
    live: "",
  },

  // ====================================
  // PROJECT 05 - HOMETOWN WEBSITE
  // ====================================

  {
    title: "Hometown: Discover Sogod",

    category: "FRONT-END WEB DEVELOPMENT",

    status: "COMPLETED",

    thumbnail: "images/hometown1.png",

    containImage: false,

    shortDescription:
      "An informational website showcasing Sogod, Southern Leyte, its history, population, and tourist destinations.",

    description:
      "Hometown: Discover Sogod is an informational website designed to showcase the Municipality of Sogod, Southern Leyte. It provides access to population statistics, barangay maps, historical information, tourist destinations, and municipal contact information. The project demonstrates front-end web development, webpage navigation, multimedia integration, and structured data presentation.",

    images: [
      {
        src: "images/hometown1.png",
        caption: "Hometown Website Homepage",
      },

      {
        src: "images/hometown2.png",
        caption: "Barangay Population Table",
      },

      {
        src: "images/hometown3.png",
        caption: "Barangay Map Page",
      },

      {
        src: "images/hometown4.png",
        caption: "Local History Page",
      },

      {
        src: "images/hometown5.png",
        caption: "Tourist Destinations Page",
      },
    ],

    features: [
      "Municipal Homepage",
      "Population Statistics",
      "Barangay Population Table",
      "Barangay Map Navigation",
      "Local History Navigation",
      "Tourist Destination Navigation",
      "Animated GIF Icons",
      "Sticky Navigation Bar",
      "Responsive Image Selection",
      "Back-to-Top Button",
    ],

    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Web Design",
      "Multimedia Integration",
      "Data Tables",
    ],

    github: "https://github.com/porphynest/hometown-website",
    live: "https://porphynest.github.io/hometown-website/",
  },
];

// ========================================
// PROJECT CAROUSEL ELEMENTS
// ========================================

const projectsTrack = document.getElementById("projects-track");

const projectDots = document.getElementById("project-dots");

const projectPrev = document.getElementById("project-prev");

const projectNext = document.getElementById("project-next");

let currentProjectSlide = 0;

// ========================================
// PROJECT STATUS CLASS
// ========================================

function getProjectStatusClass(status) {
  return status === "IN PROGRESS" ? "in-progress" : "completed";
}

// ========================================
// CREATE PROJECT CARDS
// ========================================

function renderProjectCards() {
  projectsTrack.innerHTML = "";

  portfolioProjects.forEach(function (project, index) {
    const card = document.createElement("article");

    card.className = "project-card";

    card.innerHTML = `

            <div class="project-card-image
                ${project.containImage ? "contain-image" : ""}">

                <span class="project-status
                    ${getProjectStatusClass(project.status)}">

                    ${project.status}

                </span>

                <img
                    alt="${project.title}"
                    loading="lazy"
                >

            </div>


            <div class="project-card-content">

                <p class="project-category">

                    ${project.category}

                </p>

                <h3>

                    ${project.title}

                </h3>

                <p class="project-card-description">

                    ${project.shortDescription}

                </p>

                <button
                    class="project-view-button"
                    data-project-index="${index}">

                    View More

                    <i class="fa-solid fa-arrow-up-right-from-square"></i>

                </button>

            </div>

        `;

    // IMAGE ERROR HANDLING

    const image = card.querySelector("img");

    image.addEventListener("error", function () {
      const placeholder = document.createElement("div");

      placeholder.className = "project-image-placeholder";

      placeholder.innerHTML = `

                <i class="fa-solid fa-image"></i>

                <span>Project Image Coming Soon</span>

            `;

      image.replaceWith(placeholder);
    });

    image.src = project.thumbnail;

    projectsTrack.appendChild(card);
  });

  updateProjectCarousel();
}

// ========================================
// NUMBER OF VISIBLE PROJECT CARDS
// ========================================

function getVisibleProjects() {
  const visible = parseInt(
    getComputedStyle(projectsTrack).getPropertyValue("--visible-cards"),
  );

  return visible || 1;
}

// ========================================
// MAXIMUM CAROUSEL POSITION
// ========================================

function getMaximumProjectSlide() {
  return Math.max(
    0,

    portfolioProjects.length - getVisibleProjects(),
  );
}

// ========================================
// CREATE PROJECT PAGINATION DOTS
// ========================================

function renderProjectDots() {
  projectDots.innerHTML = "";

  const totalPositions = getMaximumProjectSlide() + 1;

  for (let i = 0; i < totalPositions; i++) {
    const dot = document.createElement("button");

    dot.className =
      "project-dot" + (i === currentProjectSlide ? " active" : "");

    dot.setAttribute(
      "aria-label",

      `Go to project position ${i + 1}`,
    );

    dot.setAttribute(
      "aria-current",

      i === currentProjectSlide ? "true" : "false",
    );

    dot.addEventListener("click", function () {
      currentProjectSlide = i;

      updateProjectCarousel();

      const updatedDot = projectDots.children[i];

      if (updatedDot) updatedDot.focus();
    });

    projectDots.appendChild(dot);
  }
}

// ========================================
// UPDATE PROJECT CAROUSEL
// ========================================

function updateProjectCarousel() {
  const maxSlide = getMaximumProjectSlide();

  currentProjectSlide = Math.max(
    0,

    Math.min(currentProjectSlide, maxSlide),
  );

  const card = projectsTrack.querySelector(".project-card");

  if (!card) return;

  const gap = parseFloat(getComputedStyle(projectsTrack).columnGap) || 0;

  const cardWidth = card.getBoundingClientRect().width;

  const distance = currentProjectSlide * (cardWidth + gap);

  projectsTrack.style.transform = `translateX(-${distance}px)`;

  // DISABLE UNAVAILABLE ARROWS

  projectPrev.disabled = currentProjectSlide === 0;

  projectNext.disabled = currentProjectSlide === maxSlide;

  // DISABLE INTERACTION WITH HIDDEN CARDS

  projectsTrack
    .querySelectorAll(".project-card")

    .forEach(function (card, index) {
      card.inert =
        index < currentProjectSlide ||
        index >= currentProjectSlide + getVisibleProjects();
    });

  renderProjectDots();
}

// ========================================
// PREVIOUS PROJECT BUTTON
// ========================================

projectPrev.addEventListener("click", function () {
  currentProjectSlide--;

  updateProjectCarousel();
});

// ========================================
// NEXT PROJECT BUTTON
// ========================================

projectNext.addEventListener("click", function () {
  currentProjectSlide++;

  updateProjectCarousel();
});

// ========================================
// RESPONSIVE PROJECT CAROUSEL
// ========================================

window.addEventListener(
  "resize",

  updateProjectCarousel,
);

// ========================================
// OPEN PROJECT DETAILS BUTTON
// ========================================

projectsTrack.addEventListener("click", function (event) {
  const button = event.target.closest(".project-view-button");

  if (!button) return;

  openProjectDetails(Number(button.dataset.projectIndex));
});

// ========================================
// PROJECT MODAL ELEMENTS
// ========================================

const projectModal = document.getElementById("project-modal");

const projectModalClose = document.getElementById("project-modal-close");

const modalProjectImage = document.getElementById("modal-project-image");

const galleryCounter = document.getElementById("gallery-counter");

const galleryCaption = document.getElementById("gallery-caption");

const galleryDots = document.getElementById("gallery-dots");

const galleryPrev = document.getElementById("gallery-prev");

const galleryNext = document.getElementById("gallery-next");

let activeProjectIndex = 0;

let activeProjectImage = 0;

// ========================================
// OPEN PROJECT DETAILS
// ========================================

function openProjectDetails(index) {
  const project = portfolioProjects[index];

  if (!project) return;

  activeProjectIndex = index;

  activeProjectImage = 0;

  // PROJECT TITLE

  document.getElementById("modal-project-title").textContent =
    project.fullTitle || project.title;

  // PROJECT CATEGORY

  document.getElementById("modal-project-category").textContent =
    project.category;

  // PROJECT STATUS

  const status = document.getElementById("modal-project-status");

  status.textContent = project.status;

  status.className = "project-status " + getProjectStatusClass(project.status);

  // PROJECT DESCRIPTION

  document.getElementById("modal-project-description").textContent =
    project.description;

  // ====================================
  // PROJECT OBJECTIVES
  // ====================================

  const objectivesSection = document.getElementById("modal-objectives-section");

  const objectivesList = document.getElementById("modal-project-objectives");

  objectivesList.innerHTML = "";

  if (project.objectives && project.objectives.length) {
    objectivesSection.hidden = false;

    project.objectives.forEach(function (objective) {
      const item = document.createElement("li");

      item.textContent = objective;

      objectivesList.appendChild(item);
    });
  } else {
    objectivesSection.hidden = true;
  }

  // ====================================
  // PROJECT KEY FEATURES
  // ====================================

  const featuresContainer = document.getElementById("modal-project-features");

  featuresContainer.innerHTML = "";

  project.features.forEach(function (feature) {
    const item = document.createElement("div");

    item.className = "modal-feature";

    const icon = document.createElement("i");

    icon.className = "fa-solid fa-check";

    const text = document.createElement("span");

    text.textContent = feature;

    item.append(icon, text);

    featuresContainer.appendChild(item);
  });

  // ====================================
  // PROJECT TECHNOLOGIES
  // ====================================

  const technologiesContainer = document.getElementById(
    "modal-project-technologies",
  );

  technologiesContainer.innerHTML = "";

  project.technologies.forEach(function (technology) {
    const tag = document.createElement("span");

    tag.textContent = technology;

    technologiesContainer.appendChild(tag);
  });

  // PROJECT LINKS

  renderProjectLinks(project);

  // PROJECT IMAGE GALLERY

  updateProjectGallery();

  // DISPLAY MODAL

  if (!projectModal.open) {
    projectModal.showModal();
  }

  projectModal.scrollTop = 0;

  document.body.classList.add("project-modal-open");

  projectModalClose.focus();
}

// ========================================
// PROJECT IMAGE GALLERY
// ========================================

function updateProjectGallery() {
  const project = portfolioProjects[activeProjectIndex];

  const images = project.images;

  const totalImages = images.length;

  // HANDLE EMPTY GALLERY

  if (totalImages === 0) {
    modalProjectImage.hidden = true;

    galleryCaption.textContent = "Project images are not yet available.";

    galleryPrev.hidden = true;

    galleryNext.hidden = true;

    galleryCounter.hidden = true;

    galleryDots.hidden = true;

    return;
  }

  const image = images[activeProjectImage];

  // DISPLAY CURRENT IMAGE

  modalProjectImage.hidden = false;

  modalProjectImage.alt = image.caption || project.title;

  galleryCaption.textContent = image.caption || "";

  modalProjectImage.src = image.src;

  // IMAGE COUNTER

  galleryCounter.textContent = `${activeProjectImage + 1} / ${totalImages}`;

  // HIDE CONTROLS IF THERE IS ONLY ONE IMAGE

  galleryPrev.hidden = totalImages <= 1;

  galleryNext.hidden = totalImages <= 1;

  galleryCounter.hidden = totalImages <= 1;

  galleryDots.hidden = totalImages <= 1;

  // CREATE GALLERY DOTS

  galleryDots.innerHTML = "";

  images.forEach(function (image, index) {
    const dot = document.createElement("button");

    dot.className =
      "gallery-dot" + (index === activeProjectImage ? " active" : "");

    dot.setAttribute(
      "aria-label",

      `View project image ${index + 1}`,
    );

    dot.setAttribute(
      "aria-current",

      index === activeProjectImage ? "true" : "false",
    );

    dot.addEventListener("click", function () {
      activeProjectImage = index;

      updateProjectGallery();

      const updatedDot = galleryDots.children[index];

      if (updatedDot) updatedDot.focus();
    });

    galleryDots.appendChild(dot);
  });
}

// ========================================
// MISSING PROJECT GALLERY IMAGE
// ========================================

modalProjectImage.addEventListener(
  "error",

  function () {
    modalProjectImage.hidden = true;

    galleryCaption.textContent = "Project image not yet available.";
  },
);

// ========================================
// PREVIOUS GALLERY IMAGE
// ========================================

galleryPrev.addEventListener("click", function () {
  const total = portfolioProjects[activeProjectIndex].images.length;

  if (total <= 1) return;

  activeProjectImage = (activeProjectImage - 1 + total) % total;

  updateProjectGallery();
});

// ========================================
// NEXT GALLERY IMAGE
// ========================================

galleryNext.addEventListener("click", function () {
  const total = portfolioProjects[activeProjectIndex].images.length;

  if (total <= 1) return;

  activeProjectImage = (activeProjectImage + 1) % total;

  updateProjectGallery();
});

// ========================================
// GALLERY KEYBOARD CONTROLS
// ========================================

projectModal.addEventListener("keydown", function (event) {
  if (event.key === "ArrowLeft" && !galleryPrev.hidden) {
    event.preventDefault();

    galleryPrev.click();
  }

  if (event.key === "ArrowRight" && !galleryNext.hidden) {
    event.preventDefault();

    galleryNext.click();
  }
});

// ========================================
// PROJECT LINKS
// ========================================

function renderProjectLinks(project) {
  const linksContainer = document.getElementById("modal-project-links");

  const linksMessage = document.getElementById("modal-links-message");

  linksContainer.innerHTML = "";

  // CREATE LINK BUTTON

  function createLink(url, label, icon) {
    const link = document.createElement("a");

    link.className = "modal-project-link";

    link.href = url;

    link.target = "_blank";

    link.rel = "noopener noreferrer";

    link.innerHTML = `

            <i class="${icon}"></i>

            ${label}

        `;

    linksContainer.appendChild(link);
  }

  // GITHUB LINK

  if (project.github) {
    createLink(
      project.github,

      "GitHub",

      "fa-brands fa-github",
    );
  }

  // LIVE PREVIEW LINK

  if (project.live) {
    createLink(
      project.live,

      "Live Preview",

      "fa-solid fa-arrow-up-right-from-square",
    );
  }

  // LINK AVAILABILITY MESSAGE

  linksMessage.textContent =
    project.github || project.live
      ? "Explore the project or its source code."
      : "Public project links are not yet available.";
}

// ========================================
// CLOSE PROJECT MODAL
// ========================================

projectModalClose.addEventListener(
  "click",

  function () {
    projectModal.close();
  },
);

// ========================================
// CLOSE MODAL WHEN CLICKING OUTSIDE
// ========================================

projectModal.addEventListener(
  "click",

  function (event) {
    if (event.target !== projectModal) return;

    const bounds = projectModal.getBoundingClientRect();

    const outside =
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom;

    if (outside) {
      projectModal.close();
    }
  },
);

// ========================================
// RESTORE PAGE SCROLLING
// ========================================

projectModal.addEventListener(
  "close",

  function () {
    document.body.classList.remove("project-modal-open");
  },
);

// ========================================
// INITIALIZE PROJECTS
// ========================================

renderProjectCards();

// ========================================
// ACHIEVEMENTS DATA
// ========================================

const achievementData = {
  academic: {
    title: "Academic Honors",

    category: "ACADEMIC RECOGNITIONS",

    items: [
      {
        title: "Elementary School",
        school: "San Pedro Elementary School",
        award: "With Honors",
      },

      {
        title: "Junior High School",
        school: "Sogod National High School",
        award: "With Honors",
      },

      {
        title: "Senior High School",
        school: "Sogod National High School",
        award: "With Honors",
      },
    ],
  },

  // ====================================
  // COURSERA CERTIFICATES
  // ====================================

  coursera: {
    title: "Coursera Certificates",

    category: "ONLINE LEARNING",

    items: [
      {
        title: "CompTIA CYSA+ CS0-003: Security Operations",

        issuer: "Pearson through Coursera",

        date: "October 30, 2026",

        type: "COURSE CERTIFICATE",

        file: "certificates/Coursera_C1.pdf",
      },

      {
        title: "CompTIA CYSA+ CS0-003: Vulnerability Management",

        issuer: "Pearson through Coursera",

        date: "November 7, 2026",

        type: "COURSE CERTIFICATE",

        file: "certificates/Coursera_C2.pdf",
      },

      {
        title: "CompTIA CYSA+ CS0-003: Incident Response and Management",

        issuer: "Pearson through Coursera",

        date: "November 11, 2026",

        type: "COURSE CERTIFICATE",

        file: "certificates/Coursera_C3.pdf",
      },

      {
        title: "CompTIA CYSA+ CS0-003: Reporting and Communication",

        issuer: "Pearson through Coursera",

        date: "November 12, 2026",

        type: "COURSE CERTIFICATE",

        file: "certificates/Coursera_C4.pdf",
      },

      {
        title: "CompTIA CYSA+ CS0-003: Certification Exam",

        issuer: "Pearson through Coursera",

        date: "November 12, 2026",

        type: "COURSE CERTIFICATE",

        file: "certificates/Coursera_C5.pdf",
      },

      {
        title: "CompTIA Cybersecurity Analyst (CySA+) CS0-003",

        issuer: "Pearson through Coursera",

        date: "November 12, 2026",

        type: "SPECIALIZATION CERTIFICATE",

        file: "certificates/Coursera_C6.pdf",
      },
    ],
  },

  // ====================================
  // CISCO CERTIFICATES
  // ====================================

  cisco: {
    title: "Cisco Certificates",

    category: "TECHNICAL LEARNING",

    items: [
      {
        title: "Introduction to Cybersecurity",

        issuer: "Cisco Networking Academy",

        date: "March 24, 2026",

        type: "COURSE COMPLETION CERTIFICATE",

        file: "certificates/Cisco_1.pdf",
      },

      {
        title: "Introduction to Modern AI",

        issuer: "Cisco Networking Academy",

        date: "October 29, 2026",

        type: "COURSE COMPLETION CERTIFICATE",

        file: "certificates/Cisco_2.pdf",
      },

      {
        title: "Operating Systems Basics",

        issuer: "Cisco Networking Academy",

        date: "October 30, 2026",

        type: "COURSE COMPLETION CERTIFICATE",

        file: "certificates/Cisco_3.pdf",
      },

      {
        title: "Python Essentials 1",

        issuer: "Cisco Networking Academy",

        date: "October 29, 2026",

        type: "COURSE COMPLETION CERTIFICATE",

        file: "certificates/Cisco_4.pdf",
      },
    ],
  },
};

// ========================================
// ACHIEVEMENTS MODAL ELEMENTS
// ========================================

const achievementModal = document.getElementById("achievement-modal");

const achievementModalClose = document.getElementById(
  "achievement-modal-close",
);

const academicHonorsList = document.getElementById("academic-honors-list");

const certificateGallery = document.getElementById("certificate-gallery");

const certificateFrame = document.getElementById("certificate-frame");

const certificatePrev = document.getElementById("certificate-prev");

const certificateNext = document.getElementById("certificate-next");

const certificateDots = document.getElementById("certificate-dots");

const certificateCounter = document.getElementById("certificate-counter");

let activeAchievement = null;

let activeCertificate = 0;

// ========================================
// OPEN ACHIEVEMENT DETAILS
// ========================================

document.querySelectorAll(".achievement-button").forEach(function (button) {
  button.addEventListener("click", function () {
    openAchievement(button.dataset.achievement);
  });
});

function openAchievement(category) {
  const achievement = achievementData[category];

  if (!achievement) return;

  activeAchievement = category;

  activeCertificate = 0;

  document.getElementById("achievement-modal-title").textContent =
    achievement.title;

  document.getElementById("achievement-modal-category").textContent =
    achievement.category;

  // ACADEMIC HONORS

  if (category === "academic") {
    academicHonorsList.hidden = false;

    certificateGallery.hidden = true;

    certificateFrame.removeAttribute("src");

    academicHonorsList.innerHTML = "";

    achievement.items.forEach(function (honor) {
      const item = document.createElement("div");

      item.className = "academic-honor-item";

      item.innerHTML = `

        <i class="fa-solid fa-medal"></i>

        <div>

          <h3>${honor.title}</h3>

          <p>${honor.school}</p>

          <span>
            <i class="fa-solid fa-star"></i>
            ${honor.award}
          </span>

        </div>

      `;

      academicHonorsList.appendChild(item);
    });
  } else {
    // CERTIFICATE GALLERY

    academicHonorsList.hidden = true;

    certificateGallery.hidden = false;

    updateCertificateGallery();
  }

  if (!achievementModal.open) {
    achievementModal.showModal();
  }

  achievementModal.scrollTop = 0;

  document.body.classList.add("achievement-modal-open");

  achievementModalClose.focus();
}

// ========================================
// UPDATE CERTIFICATE GALLERY
// ========================================

function updateCertificateGallery() {
  const achievement = achievementData[activeAchievement];

  if (!achievement || activeAchievement === "academic") {
    return;
  }

  const certificates = achievement.items;

  const certificate = certificates[activeCertificate];

  const total = certificates.length;

  // DISPLAY CERTIFICATE PDF

  certificateFrame.src = certificate.file + "#toolbar=0&navpanes=0";

  certificateFrame.title = certificate.title;

  // CERTIFICATE INFORMATION

  document.getElementById("certificate-title").textContent = certificate.title;

  document.getElementById("certificate-type").textContent = certificate.type;

  document.getElementById("certificate-issuer").textContent =
    certificate.issuer;

  document.getElementById("certificate-date").textContent =
    "Completed: " + certificate.date;

  document.getElementById("certificate-link").href = certificate.file;

  // CERTIFICATE COUNTER

  certificateCounter.textContent = `${activeCertificate + 1} / ${total}`;

  // CERTIFICATE DOTS

  certificateDots.innerHTML = "";

  certificates.forEach(function (item, index) {
    const dot = document.createElement("button");

    dot.type = "button";

    dot.className =
      "certificate-dot" + (index === activeCertificate ? " active" : "");

    dot.setAttribute("aria-label", `View certificate ${index + 1}`);

    dot.setAttribute(
      "aria-current",
      index === activeCertificate ? "true" : "false",
    );

    dot.addEventListener("click", function () {
      activeCertificate = index;

      updateCertificateGallery();

      certificateDots.children[index]?.focus();
    });

    certificateDots.appendChild(dot);
  });
}

// ========================================
// PREVIOUS CERTIFICATE
// ========================================

certificatePrev.addEventListener("click", function () {
  const total = achievementData[activeAchievement].items.length;

  activeCertificate = (activeCertificate - 1 + total) % total;

  updateCertificateGallery();
});

// ========================================
// NEXT CERTIFICATE
// ========================================

certificateNext.addEventListener("click", function () {
  const total = achievementData[activeAchievement].items.length;

  activeCertificate = (activeCertificate + 1) % total;

  updateCertificateGallery();
});

// ========================================
// KEYBOARD NAVIGATION
// ========================================

achievementModal.addEventListener("keydown", function (event) {
  if (certificateGallery.hidden) return;

  if (event.key === "ArrowLeft") {
    event.preventDefault();

    certificatePrev.click();
  }

  if (event.key === "ArrowRight") {
    event.preventDefault();

    certificateNext.click();
  }
});

// ========================================
// CLOSE ACHIEVEMENTS MODAL
// ========================================

achievementModalClose.addEventListener("click", function () {
  achievementModal.close();
});

// CLOSE WHEN CLICKING OUTSIDE

achievementModal.addEventListener("click", function (event) {
  if (event.target !== achievementModal) return;

  const bounds = achievementModal.getBoundingClientRect();

  const outside =
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom;

  if (outside) {
    achievementModal.close();
  }
});

// RESTORE PAGE SCROLLING

achievementModal.addEventListener("close", function () {
  document.body.classList.remove("achievement-modal-open");

  certificateFrame.removeAttribute("src");
});
// ========================================
// MY WORLD GALLERY DATA
// ========================================

const worldGalleryData = {
  memories: {
    title: "Treasured Memories",

    category: "MOMENTS THAT MATTER",

    images: [
      {
        src: "images/family.jpeg",

        title: "My Family",

        description:
          "The moments I share with my family are among the most precious memories of my life.",
      },
    ],
  },

  destinations: {
    title: "Dream Destinations",

    category: "PLACES I DREAM OF",

    images: [
      {
        src: "images/japan.webp",

        title: "Japan",

        description:
          "The Land of the Rising Sun. I dream of experiencing its beautiful cherry blossoms, breathtaking landscapes, rich culture, and traditions.",
      },

      {
        src: "images/switzerland.jpg",

        title: "Switzerland",

        description:
          "A beautiful country known for its majestic mountains, peaceful villages, green landscapes, and breathtaking Alpine scenery.",
      },
    ],
  },
};

// ========================================
// MY WORLD MODAL ELEMENTS
// ========================================

const worldModal = document.getElementById("world-modal");

const worldModalClose = document.getElementById("world-modal-close");

const worldGalleryPhoto = document.getElementById("world-gallery-photo");

const worldGalleryPrev = document.getElementById("world-gallery-prev");

const worldGalleryNext = document.getElementById("world-gallery-next");

const worldGalleryCounter = document.getElementById("world-gallery-counter");

const worldGalleryDots = document.getElementById("world-gallery-dots");

let activeWorldGallery = null;

let activeWorldImage = 0;

// ========================================
// OPEN MY WORLD GALLERY
// ========================================

document.querySelectorAll(".world-view-button").forEach(function (button) {
  button.addEventListener("click", function () {
    openWorldGallery(button.dataset.worldGallery);
  });
});

function openWorldGallery(category) {
  const gallery = worldGalleryData[category];

  if (!gallery) return;

  activeWorldGallery = category;

  activeWorldImage = 0;

  document.getElementById("world-modal-title").textContent = gallery.title;

  document.getElementById("world-modal-category").textContent =
    gallery.category;

  updateWorldGallery();

  if (!worldModal.open) {
    worldModal.showModal();
  }

  worldModal.scrollTop = 0;

  document.body.classList.add("world-modal-open");

  worldModalClose.focus();
}

// ========================================
// UPDATE GALLERY IMAGE
// ========================================

function updateWorldGallery() {
  const gallery = worldGalleryData[activeWorldGallery];

  if (!gallery) return;

  const images = gallery.images;

  const photo = images[activeWorldImage];

  const total = images.length;

  // DISPLAY PHOTO

  worldGalleryPhoto.src = photo.src;

  worldGalleryPhoto.alt = photo.title;

  // PHOTO TITLE

  document.getElementById("world-gallery-title").textContent = photo.title;

  // PHOTO DESCRIPTION

  document.getElementById("world-gallery-description").textContent =
    photo.description;

  // IMAGE COUNTER

  worldGalleryCounter.textContent = `${activeWorldImage + 1} / ${total}`;

  // HIDE CONTROLS IF ONLY ONE PHOTO

  const singleImage = total === 1;

  worldGalleryPrev.hidden = singleImage;

  worldGalleryNext.hidden = singleImage;

  worldGalleryCounter.hidden = singleImage;

  worldGalleryDots.hidden = singleImage;

  // CREATE GALLERY DOTS

  worldGalleryDots.innerHTML = "";

  images.forEach(function (image, index) {
    const dot = document.createElement("button");

    dot.type = "button";

    dot.className =
      "world-gallery-dot" + (index === activeWorldImage ? " active" : "");

    dot.setAttribute("aria-label", `View photo ${index + 1}`);

    dot.setAttribute(
      "aria-current",
      index === activeWorldImage ? "true" : "false",
    );

    dot.addEventListener("click", function () {
      activeWorldImage = index;

      updateWorldGallery();

      worldGalleryDots.children[index]?.focus();
    });

    worldGalleryDots.appendChild(dot);
  });
}

// ========================================
// PREVIOUS PHOTO
// ========================================

worldGalleryPrev.addEventListener("click", function () {
  if (!activeWorldGallery) return;

  const total = worldGalleryData[activeWorldGallery].images.length;

  activeWorldImage = (activeWorldImage - 1 + total) % total;

  updateWorldGallery();
});

// ========================================
// NEXT PHOTO
// ========================================

worldGalleryNext.addEventListener("click", function () {
  if (!activeWorldGallery) return;

  const total = worldGalleryData[activeWorldGallery].images.length;

  activeWorldImage = (activeWorldImage + 1) % total;

  updateWorldGallery();
});

// ========================================
// KEYBOARD NAVIGATION
// ========================================

worldModal.addEventListener("keydown", function (event) {
  if (!activeWorldGallery) return;

  if (worldGalleryData[activeWorldGallery].images.length === 1) return;

  if (event.key === "ArrowLeft") {
    event.preventDefault();

    worldGalleryPrev.click();
  }

  if (event.key === "ArrowRight") {
    event.preventDefault();

    worldGalleryNext.click();
  }
});

// ========================================
// CLOSE MY WORLD MODAL
// ========================================

worldModalClose.addEventListener("click", function () {
  worldModal.close();
});

// CLOSE WHEN CLICKING OUTSIDE

worldModal.addEventListener("click", function (event) {
  if (event.target !== worldModal) return;

  const bounds = worldModal.getBoundingClientRect();

  const outside =
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom;

  if (outside) {
    worldModal.close();
  }
});

// RESTORE PAGE SCROLLING

worldModal.addEventListener("close", function () {
  document.body.classList.remove("world-modal-open");

  worldGalleryPhoto.removeAttribute("src");

  activeWorldGallery = null;
});
