// ==============================
// THEME SWITCHER
// ==============================

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

function updateThemeIcon() {
  const darkMode = document.body.classList.contains("dark-mode");

  themeIcon.className = darkMode ? "fa-solid fa-sun" : "fa-solid fa-moon";
}

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const darkMode = document.body.classList.contains("dark-mode");

  localStorage.setItem("theme", darkMode ? "dark" : "light");

  updateThemeIcon();
});

// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.setAttribute("aria-expanded", "false");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.querySelector("i").className = isOpen
    ? "fa-solid fa-xmark"
    : "fa-solid fa-bars";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.querySelector("i").className = "fa-solid fa-bars";
  });
});

// ==============================
// ACTIVE NAVIGATION
// ==============================

const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", () => {
  let current = "home";

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) {
      current = section.id;
    }
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + current,
    );
  });
});

// ==============================
// PROJECT INFORMATION
// ==============================

const projects = [
  {
    title: "Loveeeey's Slide Puzzle",
    category: "8086 Assembly Programming",

    description:
      "An interactive 4×4 hexadecimal sliding puzzle featuring ascending and descending arrangements, move tracking, and replay functionality.",

    thumbnail: "images/puzzle3.png",

    images: [
      "images/puzzle1.png",
      "images/puzzle2.png",
      "images/puzzle3.png",
      "images/puzzle4.png",
      "images/puzzle5.png",
    ],

    github: "https://github.com/Porphynest/slide-puzzle",
    live: "",
  },

  {
    title: "Your Playful Kuromi",
    category: "Assembly Language • Pixel Art",

    description:
      "A pixel art project developed using 8086 Assembly Language and the EMU8086 environment.",

    thumbnail: "images/kuromi.png",

    images: ["images/kuromi.png"],

    github: "https://github.com/Porphynest/kuromi-pixel-art",
    live: "",
  },

  {
    title: "Eco-Friendly Smart Dustpan",
    category: "AutoCAD • Engineering Design",

    description:
      "A conceptual smart dustpan design featuring a sweeping mechanism and solar-powered charging, presented through 3D and orthographic drawings.",

    thumbnail: "images/dustpan3.png",

    images: [
      "images/dustpan.png",
      "images/dustpan2.png",
      "images/dustpan3.png",
      "images/dustpan4.png",
      "images/dustpan5.png",
    ],

    github: "https://github.com/Porphynest/smart-dustpan",
    live: "",
  },

  {
    title: "Hometown: Discover Sogod",
    category: "Web Development",

    description:
      "An informational website presenting the history, barangays, population, and tourist attractions of Sogod, Southern Leyte.",

    thumbnail: "images/hometown1.png",

    images: [
      "images/hometown1.png",
      "images/hometown2.png",
      "images/hometown3.png",
      "images/hometown4.png",
      "images/hometown5.png",
    ],

    github: "https://github.com/Porphynest/hometown-website",
    live: "https://porphynest.github.io/hometown-website/",
  },
];

// ==============================
// DISPLAY PROJECT CARDS
// ==============================

const projectsGrid = document.getElementById("projects-grid");

projects.forEach((project, index) => {
  const card = document.createElement("article");

  card.className = "project-card";

  card.innerHTML = `
        <img
            src="${project.thumbnail}"
            alt="${project.title}"
            class="project-image"
            loading="lazy"
        >

        <div class="project-content">

            <span class="project-category">
                ${project.category}
            </span>

            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <button class="btn btn-outline" data-project="${index}">
                View Project
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </button>

        </div>
    `;

  projectsGrid.appendChild(card);
});

// ==============================
// PROJECT GALLERY
// ==============================

const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalImage = document.getElementById("modal-image");
const modalDescription = document.getElementById("modal-description");
const modalLinks = document.getElementById("modal-links");
const imageCounter = document.getElementById("image-counter");

const prevButton = document.getElementById("prev-image");
const nextButton = document.getElementById("next-image");

let currentProject = 0;
let currentImage = 0;

function updateGallery() {
  const project = projects[currentProject];

  modalImage.src = project.images[currentImage];

  modalImage.alt = project.title + " preview " + (currentImage + 1);

  imageCounter.textContent = `${currentImage + 1} / ${project.images.length}`;

  prevButton.style.visibility =
    project.images.length > 1 ? "visible" : "hidden";

  nextButton.style.visibility =
    project.images.length > 1 ? "visible" : "hidden";
}

function openProject(index) {
  currentProject = index;
  currentImage = 0;

  const project = projects[index];

  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;

  modalLinks.innerHTML = "";

  if (project.github) {
    modalLinks.innerHTML += `
            <a href="${project.github}"
               target="_blank"
               rel="noopener noreferrer"
               class="btn btn-primary">

                <i class="fa-brands fa-github"></i>
                GitHub Repository

            </a>
        `;
  }

  if (project.live) {
    modalLinks.innerHTML += `
            <a href="${project.live}"
               target="_blank"
               rel="noopener noreferrer"
               class="btn btn-outline">

                <i class="fa-solid fa-globe"></i>
                Live Preview

            </a>
        `;
  }

  updateGallery();

  modal.showModal();

  document.body.style.overflow = "hidden";
}

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    openProject(Number(button.dataset.project));
  });
});

prevButton.addEventListener("click", () => {
  const total = projects[currentProject].images.length;

  currentImage = (currentImage - 1 + total) % total;

  updateGallery();
});

nextButton.addEventListener("click", () => {
  const total = projects[currentProject].images.length;

  currentImage = (currentImage + 1) % total;

  updateGallery();
});

document.getElementById("close-modal").addEventListener("click", () => {
  modal.close();
});

modal.addEventListener("close", () => {
  document.body.style.overflow = "";
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    const rect = modal.getBoundingClientRect();

    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (outside) {
      modal.close();
    }
  }
});

// ==============================
// CERTIFICATIONS
// ==============================

const ciscoCertificates = [
  {
    title: "Cisco Certificate 1",
    file: "certificates/Cisco_1.pdf",
  },
  {
    title: "Cisco Certificate 2",
    file: "certificates/Cisco_2.pdf",
  },
  {
    title: "Cisco Certificate 3",
    file: "certificates/Cisco_3.pdf",
  },
  {
    title: "Cisco Certificate 4",
    file: "certificates/Cisco_4.pdf",
  },
  {
    title: "Cisco Certificate 5",
    file: "certificates/Cisco_5.pdf",
  },
  {
    title: "Cisco Certificate 6",
    file: "certificates/Cisco_6.pdf",
  },
];

const courseraCertificates = [
  {
    title: "Coursera Certificate 1",
    file: "certificates/Coursera_C1.pdf",
  },
  {
    title: "Coursera Certificate 2",
    file: "certificates/Coursera_C2.pdf",
  },
  {
    title: "Coursera Certificate 3",
    file: "certificates/Coursera_C3.pdf",
  },
  {
    title: "Coursera Certificate 4",
    file: "certificates/Coursera_C4.pdf",
  },
  {
    title: "Coursera Certificate 5",
    file: "certificates/Coursera_C5.pdf",
  },
  {
    title: "Coursera Certificate 6",
    file: "certificates/Coursera_C6.pdf",
  },
];

function displayCertificates(certificates, containerId) {
  const container = document.getElementById(containerId);

  certificates.forEach((certificate) => {
    const card = document.createElement("a");

    card.className = "certificate-card";

    card.href = certificate.file;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

    card.innerHTML = `
            <i class="fa-solid fa-award"></i>

            <div>
                <h4>${certificate.title}</h4>
                <p>View Certificate ↗</p>
            </div>
        `;

    container.appendChild(card);
  });
}

displayCertificates(ciscoCertificates, "cisco-certificates");

displayCertificates(courseraCertificates, "coursera-certificates");
