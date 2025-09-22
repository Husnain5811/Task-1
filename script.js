const IMAGES = [
  // HTML
  {
    title: "HTML Basics",
    cat: ["html"],
    src: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b0c?w=1200",
  },
  {
    title: "HTML Tags",
    cat: ["html"],
    src: "https://images.unsplash.com/photo-1621839673705-6610a996a9e9?w=1200",
  },
  {
    title: "HTML Structure",
    cat: ["html"],
    src: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200",
  },
  // CSS
  {
    title: "CSS Styling",
    cat: ["css"],
    src: "https://images.unsplash.com/photo-1505685296765-3a2736de412f?w=1200",
  },
  {
    title: "CSS Grid",
    cat: ["css"],
    src: "https://images.unsplash.com/photo-1505682634904-d7c0de2ba39b?w=1200",
  },
  {
    title: "CSS Animations",
    cat: ["css"],
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200",
  },
  // JavaScript
  {
    title: "JavaScript Logic",
    cat: ["javascript"],
    src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200",
  },
  {
    title: "JS Functions",
    cat: ["javascript"],
    src: "https://images.unsplash.com/photo-1610563166150-b34df4f3bcd6?w=1200",
  },
  {
    title: "JS Events",
    cat: ["javascript"],
    src: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=1200",
  },
  // React
  {
    title: "React Components",
    cat: ["react"],
    src: "https://images.unsplash.com/photo-1614680376739-414d85a704d6?w=1200",
  },
  {
    title: "React Hooks",
    cat: ["react"],
    src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200",
  },
  {
    title: "React UI",
    cat: ["react"],
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200",
  },
  // Node.js
  {
    title: "Node.js Backend",
    cat: ["node"],
    src: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=1200",
  },
  {
    title: "Node.js API",
    cat: ["node"],
    src: "https://images.unsplash.com/photo-1581092921461-eab62e97a0c1?w=1200",
  },
  {
    title: "Express Server",
    cat: ["node"],
    src: "https://images.unsplash.com/photo-1504805572947-34fad45aed93?w=1200",
  },
  // Database
  {
    title: "MongoDB",
    cat: ["database"],
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200",
  },
  {
    title: "SQL Database",
    cat: ["database"],
    src: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=1200",
  },
  {
    title: "Database Design",
    cat: ["database"],
    src: "https://images.unsplash.com/photo-1504805572947-34fad45aed93?w=1200",
  },
];

const gallery = document.getElementById("gallery");
const slidesContainer = document.getElementById("slides");
const filters = document.querySelectorAll(".chip");
const searchInput = document.getElementById("searchInput");
let currentFilter = "all",
  searchText = "",
  currentIndex = 0;

function buildGallery() {
  gallery.innerHTML = "";
  const filtered = IMAGES.filter(
    (img) =>
      (currentFilter === "all" || img.cat.includes(currentFilter)) &&
      img.title.toLowerCase().includes(searchText.toLowerCase())
  );
  filtered.forEach((img) => {
    const el = document.createElement("div");
    el.className = "card";
    el.dataset.index = IMAGES.indexOf(img);
    el.innerHTML = `<img src="${img.src}" alt="${img.title}">`;
    el.addEventListener("click", () =>
      openLightbox(parseInt(el.dataset.index))
    );
    gallery.appendChild(el);
  });
}
function buildSlider() {
  slidesContainer.innerHTML = "";
  IMAGES.forEach((img) => {
    const slide = document.createElement("div");
    slide.className = "slide";
    slide.innerHTML = `<img src="${img.src}" alt="${img.title}">`;
    slidesContainer.appendChild(slide);
  });
}
function showSlide(idx) {
  currentIndex = (idx + IMAGES.length) % IMAGES.length;
  slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
}
setInterval(() => showSlide(currentIndex + 1), 4000);
document.getElementById("prevSlide").onclick = () =>
  showSlide(currentIndex - 1);
document.getElementById("nextSlide").onclick = () =>
  showSlide(currentIndex + 1);

// Lightbox
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
function openLightbox(idx) {
  currentIndex = idx;
  lbImg.src = IMAGES[currentIndex].src;
  lightbox.classList.add("open");
}
function closeLightbox() {
  lightbox.classList.remove("open");
}
function showNext() {
  openLightbox((currentIndex + 1) % IMAGES.length);
}
function showPrev() {
  openLightbox((currentIndex - 1 + IMAGES.length) % IMAGES.length);
}
document.getElementById("close").onclick = closeLightbox;
document.getElementById("next").onclick = showNext;
document.getElementById("prev").onclick = showPrev;

// Filters
filters.forEach((f) =>
  f.addEventListener("click", () => {
    filters.forEach((x) => x.classList.remove("active"));
    f.classList.add("active");
    currentFilter = f.dataset.filter;
    buildGallery();
  })
);

// Search
searchInput.addEventListener("input", (e) => {
  searchText = e.target.value;
  buildGallery();
});

buildSlider();
buildGallery();
