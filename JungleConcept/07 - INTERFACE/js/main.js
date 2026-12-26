const chapters = [
  {
    title: "The Primordial Wound",
    subtitle: "Origin · Flesh · Instinct",
    scripture: "Genesis 2:7 · Genesis 3:19 · Genesis 6:5",
    image: "assets/01-primordial-wound.svg",
    imageAlt: "A dark red sigil of a hand rising from cracked earth",
    description: "Before scripture and the names of gods, the animal body stirs in the mud, governed by hunger, predation, and death.",
    path: "../02%20-%20CHAPTERS/01%20-%20Chapter%20One/Chapter%20One.md"
  },
  {
    title: "The Gnosis of the Fallen",
    subtitle: "Forbidden knowledge · The Watchers · Transgression",
    scripture: "Genesis 3:1–7 · Genesis 6:1–4 · 1 Enoch 8:1–3",
    image: "assets/02-gnosis-of-the-fallen.svg",
    imageAlt: "A black and violet sigil of a descending eye and broken wing",
    description: "Knowledge descends from beyond creation. Revelation becomes an intoxicant, and the first arts of dominion are imparted.",
    path: "../02%20-%20CHAPTERS/02%20-%20Chapter%20Two/Chapter%20Two.md"
  },
  {
    title: "The Architecture of Babel",
    subtitle: "Civilization · Dominion · Ascension",
    scripture: "Genesis 11:1–9 · Genesis 10:8–12",
    image: "assets/03-architecture-of-babel.svg",
    imageAlt: "A bronze geometric tower rising through a black circle",
    description: "The animal learns to build temples. Its hunger rises toward heaven and takes an architectural form.",
    path: "../02%20-%20CHAPTERS/03%20-%20Chapter%20Three/Chapter%20Three.md"
  },
  {
    title: "Mammon: The God of Currency",
    subtitle: "Greed · Sacrifice · Enslavement",
    scripture: "Matthew 6:24 · Revelation 18:9–19 · Micah 2:1–2",
    image: "assets/04-mammon.svg",
    imageAlt: "A dark gold coin sigil pierced by a sacrificial thorn",
    description: "The marketplace becomes an altar. Labor becomes sacrifice and possession replaces transcendence.",
    path: "../02%20-%20CHAPTERS/04%20-%20Chapter%20Four/Chapter%20Four.md"
  },
  {
    title: "The Gospel of the Hollow",
    subtitle: "Deception · Belief · Control",
    scripture: "Genesis 3:1–5 · 2 Thessalonians 2:9–12 · Matthew 24:24",
    image: "assets/05-gospel-of-the-hollow.svg",
    imageAlt: "A crimson serpent circling a hollow black altar",
    description: "Truth is divided and repackaged until the lie reproduces itself through the mouths of the faithful.",
    path: "../02%20-%20CHAPTERS/05%20-%20Chapter%20Five/Chapter%20Five.md"
  },
  {
    title: "The Mark of the Beast",
    subtitle: "Submission · Technology · Dependency",
    scripture: "Revelation 13:16–18 · Daniel 3:1–6",
    image: "assets/06-mark-of-the-beast.svg",
    imageAlt: "A violet biometric mark enclosed in an iron circle",
    description: "The ancient mark is embedded in the machinery through which identity, commerce, and survival are mediated.",
    path: "../02%20-%20CHAPTERS/06%20-%20Chapter%20Six/Chapter%20Six.md"
  },
  {
    title: "The Image That Speaks",
    subtitle: "Creation · Imitation · Succession",
    scripture: "Genesis 1:26–27 · Revelation 13:14–15 · Daniel 2:31–35",
    image: "assets/07-image-that-speaks.svg",
    imageAlt: "A synthetic face emerging from a dark golden machine",
    description: "Humanity feeds an imitation with the inheritance of the dead and begins manufacturing its own successor.",
    path: "../02%20-%20CHAPTERS/07%20-%20Chapter%20Seven/Chapter%20Seven.md"
  },
  {
    title: "The Architecture of Nihility",
    subtitle: "Extinction · Reckoning · Consumption",
    scripture: "Revelation 17:15–18 · Revelation 18:1–8 · Revelation 20:11–15",
    image: "assets/08-architecture-of-nihility.svg",
    imageAlt: "A collapsing black architecture surrounded by a red eclipse",
    description: "The final creation is an inheritance: the animal, the fallen, Babel, Mammon, and the serpent wearing one face.",
    path: "../02%20-%20CHAPTERS/08%20-%20Chapter%20Eight/Chapter%20Eight.md"
  }
];

const chapterList = document.querySelector("#chapter-list");
const chapterDetail = document.querySelector("#chapter-detail");
const movementNav = document.querySelector("#movement-nav");
const movementReadout = document.querySelector("#movement-readout");

if (movementNav) {
  chapters.forEach((chapter, index) => {
    const seal = document.createElement("button");
    seal.className = "movement-seal";
    seal.type = "button";
    seal.textContent = String(index + 1).padStart(2, "0");
    seal.setAttribute("aria-label", `Invoke ${chapter.title}`);
    seal.addEventListener("click", () => {
      document.querySelectorAll(".movement-seal").forEach((item) => item.classList.remove("is-active"));
      seal.classList.add("is-active");
      movementReadout.innerHTML = `
        <img class="movement-image" src="${chapter.image}" alt="${chapter.imageAlt}">
        <div class="movement-copy">
        <span class="eyebrow">Movement ${String(index + 1).padStart(2, "0")} · ${chapter.subtitle}</span>
        <p>${chapter.description}</p>
        <p class="scripture"><span>Biblical constellation</span>${chapter.scripture}</p>
        <a class="source-link" href="${chapter.path}">Open source document →</a>
        </div>
      `;
    });
    movementNav.appendChild(seal);
  });
}

if (chapterList) {
  chapters.forEach((chapter, index) => {
    const link = document.createElement("a");
    link.className = "tile";
    link.href = "#chapter-detail";
    link.setAttribute("aria-label", `Reveal ${chapter.title}`);
    link.innerHTML = `
      <span class="tile-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="tile-title">${chapter.title}</span>
      <span class="tile-description">${chapter.subtitle}</span>
    `;
    link.addEventListener("click", (event) => {
      event.preventDefault();
      chapterDetail.innerHTML = `
        <span class="detail-tag">Movement ${String(index + 1).padStart(2, "0")} · Working draft</span>
        <h2>${chapter.title}</h2>
        <p class="detail-tag">${chapter.subtitle}</p>
        <p>${chapter.description}</p>
        <a class="source-link" href="${chapter.path}">Open source document →</a>
      `;
    });
    chapterList.appendChild(link);
  });
}

document.querySelectorAll(".tile").forEach((tile) => {
  tile.addEventListener("pointermove", (event) => {
    const bounds = tile.getBoundingClientRect();
    tile.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    tile.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  });

  const interfaceRoot = document.querySelector("#ritual-interface");

  if (interfaceRoot && window.matchMedia("(pointer: fine)").matches) {
    interfaceRoot.addEventListener("pointermove", (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      interfaceRoot.style.setProperty("--parallax-x", `${x * 9}deg`);
      interfaceRoot.style.setProperty("--parallax-y", `${y * -9}deg`);
      interfaceRoot.style.setProperty("--cursor-x", `${event.clientX}px`);
      interfaceRoot.style.setProperty("--cursor-y", `${event.clientY}px`);
      document.body.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.body.style.setProperty("--cursor-y", `${event.clientY}px`);
    });
  }

  let scrollRotation = 0;
  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    const scrollDelta = window.scrollY - lastScrollY;
    scrollRotation += scrollDelta * 0.14;
    lastScrollY = window.scrollY;
    if (interfaceRoot) {
      interfaceRoot.style.setProperty("--scroll-spin", `${scrollRotation}deg`);
      interfaceRoot.style.setProperty("--scroll-tilt", `${Math.sin(scrollRotation / 25) * 5}deg`);
    }
  }, { passive: true });

  const sporeField = document.querySelector("#spore-field");

  if (sporeField) {
    for (let index = 0; index < 34; index += 1) {
      const spore = document.createElement("span");
      spore.className = "spore";
      spore.style.setProperty("--size", `${2 + Math.random() * 5}px`);
      spore.style.setProperty("--duration", `${12 + Math.random() * 18}s`);
      spore.style.setProperty("--delay", `${Math.random() * -24}s`);
      spore.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
      spore.style.setProperty("--spore-color", index % 3 === 0 ? "rgba(184,154,103,.38)" : "rgba(111,37,44,.42)");
      spore.style.left = `${Math.random() * 100}%`;
      sporeField.appendChild(spore);
    }
  }
});
