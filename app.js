// Firebase Configuration (shsclass9thc)
const firebaseConfig = {
  apiKey: "AIzaSyCJs9T0VK8T3lb7atQ_G-fS8YIVUAfaQq8",
  authDomain: "shsclass9thc.firebaseapp.com",
  projectId: "shsclass9thc",
  storageBucket: "shsclass9thc.firebasestorage.app",
  messagingSenderId: "1032038843719",
  appId: "1:1032038843719:web:1b0509fa89cc7e7aee3862",
  measurementId: "G-ZPGE6EX0G2"
};

// Cloudinary Configuration
const CLOUDINARY_CLOUD_NAME = "dpeijmtb6";
const CLOUDINARY_UPLOAD_PRESET = "sacredians_upload";

let db = null;
try {
  if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
  db = firebase.firestore();
} catch (e) {
  console.error("Firebase init error:", e);
}

// =========================================================
// MULTI-SCREEN ROUTER (Navigates to 11 Dedicated Screens)
// =========================================================
const ROUTE_TITLES = {
  "home": "Home",
  "about-history": "About / History & Heritage",
  "principal-message": "Principal's Desk",
  "facilities-screen": "Academic / Campus Facilities",
  "faculty-screen": "Academic / Best Teachers & Faculty",
  "toppers-screen": "Achievements / Our School Toppers",
  "activities-screen": "Activities / Co-Curricular & Sports",
  "news-screen": "News & Events",
  "gallery-screen": "Image Gallery",
  "reviews-screen": "Student & Parent Reviews",
  "contact-screen": "Contact"
};

window.navigateTo = function (routeKey, pushHash = true) {
  const targetRoute = ROUTE_TITLES[routeKey] ? routeKey : "home";

  document.querySelectorAll(".page-screen").forEach(sec => sec.classList.remove("active"));
  const activeScreen = document.getElementById(`screen-${targetRoute}`);
  if (activeScreen) activeScreen.classList.add("active");

  const breadcrumbBar = document.getElementById("breadcrumbBar");
  const breadcrumbCurrent = document.getElementById("breadcrumbCurrent");
  if (targetRoute === "home") {
    breadcrumbBar.style.display = "none";
  } else {
    breadcrumbBar.style.display = "block";
    breadcrumbCurrent.textContent = ROUTE_TITLES[targetRoute];
  }

  document.querySelectorAll(".nav-item > a").forEach(a => {
    a.classList.toggle("active-nav", a.dataset.route === targetRoute);
  });

  document.getElementById("navLinks").classList.remove("open");
  document.querySelectorAll(".nav-item.open").forEach(item => item.classList.remove("open"));

  if (pushHash) {
    history.pushState(null, "", `#${targetRoute}`);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
};

document.addEventListener("click", (e) => {
  const link = e.target.closest("a[data-route]");
  if (link) {
    if (window.innerWidth <= 768 && link.parentElement.classList.contains("has-dropdown") && !link.parentElement.classList.contains("open")) {
      e.preventDefault();
      link.parentElement.classList.add("open");
      return;
    }
    e.preventDefault();
    navigateTo(link.dataset.route);
  }
});

window.addEventListener("popstate", () => {
  const hashRoute = window.location.hash.replace("#", "") || "home";
  navigateTo(hashRoute, false);
});

// =========================================================
// DUAL-PHOTO HOME HERO SLIDER
// =========================================================
let currentHeroIdx = 0;
const heroSlides = document.querySelectorAll(".hero-slide");
const heroDashes = document.querySelectorAll(".hero-dash");

function setHeroSlide(idx) {
  currentHeroIdx = idx;
  heroSlides.forEach((s, i) => s.classList.toggle("active", i === idx));
  heroDashes.forEach((d, i) => d.classList.toggle("active", i === idx));
}

setInterval(() => {
  setHeroSlide((currentHeroIdx + 1) % heroSlides.length);
}, 4800);

heroDashes.forEach(dash => {
  dash.addEventListener("click", () => setHeroSlide(parseInt(dash.dataset.target, 10)));
});

// =========================================================
// INITIAL DATA & STATE
// =========================================================
const DEFAULT_PRINCIPAL = {
  name: "Sr. Edwina",
  quote: "“Education is not the filling of a pail, but the lighting of a fire.” – William Butler Yeats",
  text: "With deep reverence and gratitude, I extend my heartfelt greetings from the hallowed corridors of Sacred Heart Convent Hr. Sec. School, Mathura — a beacon of learning since 1967. What had begun as a humble seed sown in the sacred soil of this holy city, through divine grace and tireless dedication, has blossomed into a thriving institution that stands tall in both academic excellence and moral integrity.",
  subText: "For over six decades, Sacred Heart has stood as a beacon of transformative education, illuminating minds and nurturing souls. Our founding vision—excellence in education rooted in faith, service, and moral strength—continues to guide our journey."
};

const DEFAULT_ANNOUNCEMENTS = [
  { id: "a1", day: "02", month: "NOV", title: "Nursery Registration 2026-27", desc: "Registration Open for Class Nursery: 2nd November to 31st December 2026; Registration forms to be downloaded from the school." },
  { id: "a2", day: "25", month: "APR", title: "ICSE & ISC Board Examination Results", desc: "Heartiest congratulations to our ICSE & ISC rank holders for achieving 100% pass results." },
  { id: "a3", day: "06", month: "JUL", title: "New Academic Session Orientation", desc: "Welcome assembly and orientation program for students and parents of Sacred Heart Convent Hr. Sec. School." }
];

const DEFAULT_SEGMENTS = [
  {
    id: "seg_teachers",
    title: "Best Teachers",
    subtitle: "",
    mode: "moving-cards",
    cardStyle: "faculty",
    items: [
      {
        id: "t1",
        name: "Mrs. Sunita Sharma",
        sub: "English Literature & Language",
        desc: "Senior English faculty inspiring eloquence, literature appreciation, and academic excellence across ICSE and ISC classes.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "t2",
        name: "Mr. Rajesh Kulkarni",
        sub: "Physics & Science Lab",
        desc: "Head of Physics mentoring ISC Science students for board distinctions and national science olympiads.",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "t3",
        name: "Mrs. Meenakshi Agarwal",
        sub: "Mathematics & Computer Science",
        desc: "Dedicated educator building strong analytical foundations through interactive smart classroom learning.",
        image: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "t4",
        name: "Mr. Vivek Chaturvedi",
        sub: "Commerce & Economics",
        desc: "Guiding ISC Commerce scholars with practical financial, accounting, and economic insights.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "t5",
        name: "Mrs. Kavita Nair",
        sub: "Chemistry & Biology",
        desc: "Nurturing scientific curiosity and laboratory excellence for senior secondary science batches.",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  {
    id: "seg_toppers_icse",
    title: "Our School Toppers",
    subtitle: "",
    mode: "moving-cards",
    cardStyle: "topper",
    items: [
      { id: "top1", name: "BHAVYA KHANNA", sub: "96.6%", desc: "First Rank — ICSE Rank Holders 2025-26, Sacred Heart Convent Higher Secondary School, Mathura.", image: "https://ui-avatars.com/api/?name=Bhavya+Khanna&background=6e113c&color=fff&size=400" },
      { id: "top2", name: "PIHU TIWARI", sub: "96%", desc: "Second Rank — ICSE Rank Holders 2025-26, Sacred Heart Convent Higher Secondary School, Mathura.", image: "https://ui-avatars.com/api/?name=Pihu+Tiwari&background=6e113c&color=fff&size=400" },
      { id: "top3", name: "HARSHIT GUPTA", sub: "96%", desc: "Second Rank — ICSE Rank Holders 2025-26, Sacred Heart Convent Higher Secondary School, Mathura.", image: "https://ui-avatars.com/api/?name=Harshit+Gupta&background=6e113c&color=fff&size=400" },
      { id: "top4", name: "ANVI RATHORE", sub: "95.6%", desc: "Third Rank — ICSE Rank Holders 2025-26, Sacred Heart Convent Higher Secondary School, Mathura.", image: "https://ui-avatars.com/api/?name=Anvi+Rathore&background=6e113c&color=fff&size=400" },
      { id: "top5", name: "JAI SOLANKI", sub: "92.5%", desc: "First Rank — ISC Science 2025-26, Sacred Heart Convent Higher Secondary School, Mathura.", image: "https://ui-avatars.com/api/?name=Jai+Solanki&background=0b4a8f&color=fff&size=400" },
      { id: "top6", name: "YASHIT CHAUDHARY", sub: "91.5%", desc: "Second Rank — ISC Science 2025-26, Sacred Heart Convent Higher Secondary School, Mathura.", image: "https://ui-avatars.com/api/?name=Yashit+Chaudhary&background=0b4a8f&color=fff&size=400" },
      { id: "top7", name: "ANSHANSHI PANDEY", sub: "88.75%", desc: "Third Rank — ISC Science 2025-26, Sacred Heart Convent Higher Secondary School, Mathura.", image: "https://ui-avatars.com/api/?name=Anshanshi+Pandey&background=0b4a8f&color=fff&size=400" },
      { id: "top8", name: "ALOKIK BANSAL", sub: "89.25%", desc: "First Rank — ISC Commerce 2025-26, Sacred Heart Convent Higher Secondary School, Mathura.", image: "https://ui-avatars.com/api/?name=Alokik+Bansal&background=4f0a2a&color=fff&size=400" },
      { id: "top9", name: "RAGHAV CHATURVEDI", sub: "79.25%", desc: "Second Rank — ISC Commerce 2025-26, Sacred Heart Convent Higher Secondary School, Mathura.", image: "https://ui-avatars.com/api/?name=Raghav+Chaturvedi&background=4f0a2a&color=fff&size=400" },
      { id: "top10", name: "HARSH VAISHNEY", sub: "77.25%", desc: "Third Rank — ISC Commerce 2025-26, Sacred Heart Convent Higher Secondary School, Mathura.", image: "https://ui-avatars.com/api/?name=Harsh+Vaishney&background=4f0a2a&color=fff&size=400" }
    ]
  }
];

const DEFAULT_GALLERY = [
  { id: "g1", title: "Labour Day Celebration in School", desc: "Students and staff honoring the dedication and hard work of our support staff at SHCS Mathura.", image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=700&q=80" },
  { id: "g2", title: "Teacher Orientation: Teaching as a Vocation", desc: "Faculty enrichment workshop held at Sacred Heart Convent Higher Secondary School, Mathura.", image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=700&q=80" },
  { id: "g3", title: "Orientation Session For Classes X to XII", desc: "Academic guidance and career counseling session for senior secondary students.", image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=700&q=80" },
  { id: "g4", title: "Every Day is Earth Day. Protect our Planet", desc: "Environmental awareness and tree plantation initiative by Sacred Heart students.", image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=700&q=80" },
  { id: "g5", title: "Annual Day Choir & Cultural Evening", desc: "Students performing at the Annual Day celebration under the spotlight at SHCS Mathura.", image: "https://res.cloudinary.com/dpeijmtb6/image/upload/v1797145714/School_Choir_Concert_Under_the_Spotlight_casvrt.png" }
];

const DEFAULT_REVIEWS = [
  {
    id: "r1",
    name: "Aarav Chaturvedi",
    city: "Mathura",
    studentClass: "Class XII (Science)",
    teacherName: "Mr. Rajesh Kulkarni",
    rating: 5,
    text: "Sacred Heart Convent has shaped both my academic discipline and moral values. The science labs and supportive faculty helped me excel in my board exams.",
    featured: true,
    createdAt: Date.now() - 10000
  },
  {
    id: "r2",
    name: "Priya Bansal",
    city: "Vrindavan",
    studentClass: "Alumni (Batch 2025)",
    teacherName: "Mrs. Sunita Sharma",
    rating: 5,
    text: "The best ICSE & ISC school in Mathura! Every teacher encourages students to participate in debates, sports, and cultural events alongside academics.",
    featured: true,
    createdAt: Date.now() - 20000
  },
  {
    id: "r3",
    name: "Dr. Rakesh Mittal",
    city: "Mathura Cantt",
    studentClass: "Parent",
    teacherName: "",
    rating: 5,
    text: "A safe, disciplined, and nurturing environment under Sr. Edwina's leadership. Both of my children have grown tremendously in confidence here.",
    featured: true,
    createdAt: Date.now() - 30000
  }
];

let principalData = JSON.parse(localStorage.getItem("shcs_v5_principal")) || DEFAULT_PRINCIPAL;
let announcementsData = JSON.parse(localStorage.getItem("shcs_v5_announcements")) || DEFAULT_ANNOUNCEMENTS;
let segmentsData = JSON.parse(localStorage.getItem("shcs_v5_segments")) || DEFAULT_SEGMENTS;
let galleryData = JSON.parse(localStorage.getItem("shcs_v5_gallery")) || DEFAULT_GALLERY;
let reviewsData = JSON.parse(localStorage.getItem("shcs_v5_reviews")) || DEFAULT_REVIEWS;

let activeTimers = [];
const pausedSections = new Set();

async function saveAllState() {
  localStorage.setItem("shcs_v5_principal", JSON.stringify(principalData));
  localStorage.setItem("shcs_v5_announcements", JSON.stringify(announcementsData));
  localStorage.setItem("shcs_v5_segments", JSON.stringify(segmentsData));
  localStorage.setItem("shcs_v5_gallery", JSON.stringify(galleryData));
  localStorage.setItem("shcs_v5_reviews", JSON.stringify(reviewsData));
  if (db) {
    try {
      await db.collection("portal_state").doc("main").set({
        principalData,
        announcementsData,
        segmentsData,
        reviewsData,
        updatedAt: Date.now()
      });
    } catch (e) {
      console.warn("Firestore write skipped:", e.message);
    }
  }
}

async function loadFromFirestore() {
  if (!db) return;
  try {
    const snap = await db.collection("portal_state").doc("main").get();
    if (snap.exists) {
      const d = snap.data();
      if (d.principalData) principalData = d.principalData;
      if (d.announcementsData) announcementsData = d.announcementsData;
      if (d.segmentsData) segmentsData = d.segmentsData;
      if (d.reviewsData) reviewsData = d.reviewsData;
      renderAll();
    }
  } catch (e) {
    console.warn("Firestore read skipped:", e.message);
  }
}

function escapeHTML(str) {
  if (!str) return "";
  return String(str).replace(/[&<>"']/g, m => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}

// =========================================================
// DETAILED CARD MODAL
// =========================================================
window.openDetailModal = function (category, title, sub, desc, imgUrl) {
  document.getElementById("detailModalCategory").textContent = category;
  document.getElementById("detailModalTitle").textContent = title;
  document.getElementById("detailModalSub").textContent = sub;
  document.getElementById("detailModalDesc").textContent = desc;
  document.getElementById("detailModalImg").src = imgUrl;
  document.getElementById("detailModalImg").alt = title;
  document.getElementById("detailModal").classList.add("open");
};

document.getElementById("closeDetailModal").addEventListener("click", () => {
  document.getElementById("detailModal").classList.remove("open");
});

document.getElementById("detailModal").addEventListener("click", (e) => {
  if (e.target.id === "detailModal") {
    document.getElementById("detailModal").classList.remove("open");
  }
});

// =========================================================
// RENDER PRINCIPAL & ANNOUNCEMENTS
// =========================================================
function renderPrincipal() {
  document.getElementById("principalNameDisplay").textContent = principalData.name;
  document.getElementById("principalQuoteDisplay").textContent = principalData.quote;
  document.getElementById("principalTextDisplay").textContent = principalData.text;
  document.getElementById("principalSubTextDisplay").textContent = principalData.subText;

  document.getElementById("subPrincipalName").textContent = principalData.name;
  document.getElementById("subPrincipalQuote").textContent = principalData.quote;
  document.getElementById("subPrincipalText").textContent = principalData.text;
  document.getElementById("subPrincipalSubText").textContent = principalData.subText;
}

function renderAnnouncements() {
  const html = announcementsData.map(a => `
    <div class="announcement-item">
      <div class="date-badge"><span>${escapeHTML(a.day)}</span><span>${escapeHTML(a.month)}</span></div>
      <div class="announcement-info">
        <h4>${escapeHTML(a.title)}</h4>
        <p>${escapeHTML(a.desc)}</p>
      </div>
    </div>
  `).join("");
  document.getElementById("homeAnnouncementsList").innerHTML = announcementsData.slice(0, 3).map(a => `
    <div class="announcement-item">
      <div class="date-badge"><span>${escapeHTML(a.day)}</span><span>${escapeHTML(a.month)}</span></div>
      <div class="announcement-info">
        <h4>${escapeHTML(a.title)}</h4>
        <p>${escapeHTML(a.desc)}</p>
      </div>
    </div>
  `).join("");
  document.getElementById("fullAnnouncementsList").innerHTML = html;
}

// =========================================================
// BUILD CARD HTML & RENDER SECTIONS + SUB-PAGES
// =========================================================
function buildCardHTML(item, cardStyle, sectionTitle) {
  const fallbackImg = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=6e113c&color=fff&size=400`;
  const imgSrc = item.image || fallbackImg;
  const safeName = escapeHTML(item.name);
  const safeSub = escapeHTML(item.sub);
  const safeDesc = escapeHTML(item.desc);
  const safeImg = escapeHTML(imgSrc);

  const clickAttr = `onclick="openDetailModal('${escapeHTML(sectionTitle)}', '${safeName.replace(/'/g, "\\'")}', '${safeSub.replace(/'/g, "\\'")}', '${safeDesc.replace(/'/g, "\\'")}', '${safeImg.replace(/'/g, "\\'")}')"`;

  if (cardStyle === "topper") {
    return `
      <div class="topper-card rotating-card-anim" ${clickAttr}>
        <div class="topper-photo-wrap">
          <img src="${safeImg}" alt="${safeName}" />
        </div>
        <div class="topper-meta">
          <h4>${safeName}</h4>
          <div class="score">${safeSub}</div>
          <div class="rank">${safeDesc.split("—")[0].trim()}</div>
        </div>
      </div>
    `;
  }

  return `
    <div class="faculty-card rotating-card-anim" ${clickAttr}>
      <img src="${safeImg}" alt="${safeName}" />
      <div class="faculty-body">
        <h4>${safeName}</h4>
        <div class="faculty-sub">${safeSub}</div>
        <p class="faculty-desc">${safeDesc}</p>
        <span class="card-click-hint">View Details &rarr;</span>
      </div>
    </div>
  `;
}

function renderDynamicSegments() {
  const root = document.getElementById("dynamicSectionsRoot");
  root.innerHTML = segmentsData.map((seg, sIdx) => {
    const bgStyle = sIdx % 2 === 0 ? "background: #f9fafb; border-top: 1px solid #e5e7eb; border-bottom: 1px solid #e5e7eb;" : "background: #ffffff;";
    const subtitleHTML = seg.subtitle ? `<div class="section-subtitle">${escapeHTML(seg.subtitle)}</div>` : "";
    const targetScreen = seg.cardStyle === "topper" ? "toppers-screen" : "faculty-screen";

    if (seg.mode === "message-only") {
      return `
        <div style="${bgStyle}">
          <section class="section">
            <div class="section-header">
              ${subtitleHTML}
              <h2 class="section-title">${escapeHTML(seg.title)}</h2>
            </div>
            <div class="segment-message-box">${escapeHTML(seg.message || "")}</div>
          </section>
        </div>
      `;
    }

    if (seg.mode === "single-image") {
      return `
        <div style="${bgStyle}">
          <section class="section">
            <div class="section-header">
              ${subtitleHTML}
              <h2 class="section-title">${escapeHTML(seg.title)}</h2>
            </div>
            <div class="segment-single-box">
              <img src="${escapeHTML(seg.singleImage || 'https://res.cloudinary.com/dpeijmtb6/image/upload/v1797145617/Ceremonial_Group_Portrait_with_Marigold_Lamp_lorqp4.png')}" alt="${escapeHTML(seg.title)}" />
              <div>
                <h3 style="font-family: 'Playfair Display', serif; color: var(--maroon); margin-bottom: 10px;">${escapeHTML(seg.title)}</h3>
                <p style="color: #374151; font-size: 0.96rem;">${escapeHTML(seg.message || "")}</p>
              </div>
            </div>
          </section>
        </div>
      `;
    }

    const allItems = seg.items || [];
    return `
      <div style="${bgStyle}">
        <section class="section">
          <div class="section-header">
            ${subtitleHTML}
            <h2 class="section-title">${escapeHTML(seg.title)}</h2>
          </div>
          <div class="rotating-row-grid" id="grid_${escapeHTML(seg.id)}"
               onmouseenter="pausedSections.add('${escapeHTML(seg.id)}')"
               onmouseleave="pausedSections.delete('${escapeHTML(seg.id)}')">
            ${allItems.map(item => buildCardHTML(item, seg.cardStyle, seg.title)).join("")}
          </div>
          <div style="text-align: center; margin-top: 26px;">
            <a href="#${targetScreen}" data-route="${targetScreen}" class="btn btn-maroon">View All ${escapeHTML(seg.title)} &rarr;</a>
          </div>
        </section>
      </div>
    `;
  }).join("");

  const teacherSeg = segmentsData.find(s => s.id === "seg_teachers") || segmentsData.find(s => s.cardStyle === "faculty");
  if (teacherSeg && teacherSeg.items) {
    document.getElementById("fullFacultyGrid").innerHTML = teacherSeg.items.map(item => buildCardHTML(item, "faculty", teacherSeg.title)).join("");
  }

  const topperSeg = segmentsData.find(s => s.id === "seg_toppers_icse") || segmentsData.find(s => s.cardStyle === "topper");
  if (topperSeg && topperSeg.items) {
    document.getElementById("fullToppersGrid").innerHTML = topperSeg.items.map(item => buildCardHTML(item, "topper", topperSeg.title)).join("");
  }

  setupStaggeredRotations();
}

function renderGallery() {
  const buildGalCard = g => {
    const safeTitle = escapeHTML(g.title);
    const safeDesc = escapeHTML(g.desc || g.title);
    const safeImg = escapeHTML(g.image);
    return `
      <div class="gallery-card rotating-card-anim"
           onclick="openDetailModal('Campus Gallery', '${safeTitle.replace(/'/g, "\\'")}', 'Sacred Heart Convent Mathura', '${safeDesc.replace(/'/g, "\\'")}', '${safeImg.replace(/'/g, "\\'")}')">
        <img src="${safeImg}" alt="${safeTitle}" />
        <div class="gallery-caption">${safeTitle}</div>
      </div>
    `;
  };

  document.getElementById("homeGalleryGrid").innerHTML = galleryData.map(buildGalCard).join("");
  document.getElementById("fullGalleryGrid").innerHTML = galleryData.map(buildGalCard).join("");
}

function setupStaggeredRotations() {
  activeTimers.forEach(t => clearInterval(t));
  activeTimers = [];

  const speeds = [2800, 3500, 4200, 4900];

  segmentsData.forEach((seg, idx) => {
    if (seg.mode === "moving-cards" && Array.isArray(seg.items) && seg.items.length > 1) {
      const intervalMs = speeds[idx % speeds.length];
      const timer = setInterval(() => {
        if (pausedSections.has(seg.id)) return;
        const first = seg.items.shift();
        seg.items.push(first);
        const gridEl = document.getElementById(`grid_${seg.id}`);
        if (gridEl) {
          gridEl.innerHTML = seg.items.map(item => buildCardHTML(item, seg.cardStyle, seg.title)).join("");
          if (window.innerWidth <= 1024) {
            gridEl.scrollBy({ left: 220, behavior: "smooth" });
            if (gridEl.scrollLeft + gridEl.clientWidth >= gridEl.scrollWidth - 20) {
              gridEl.scrollTo({ left: 0, behavior: "smooth" });
            }
          }
        }
      }, intervalMs);
      activeTimers.push(timer);
    }
  });

  const homeGalEl = document.getElementById("homeGalleryGrid");
  if (homeGalEl) {
    homeGalEl.onmouseenter = () => pausedSections.add("gallery");
    homeGalEl.onmouseleave = () => pausedSections.delete("gallery");
  }
  if (galleryData.length > 1) {
    const gTimer = setInterval(() => {
      if (pausedSections.has("gallery")) return;
      const firstG = galleryData.shift();
      galleryData.push(firstG);
      const galGrid = document.getElementById("homeGalleryGrid");
      if (galGrid) {
        galGrid.innerHTML = galleryData.map(g => {
          const safeTitle = escapeHTML(g.title);
          const safeDesc = escapeHTML(g.desc || g.title);
          const safeImg = escapeHTML(g.image);
          return `
            <div class="gallery-card rotating-card-anim"
                 onclick="openDetailModal('Campus Gallery', '${safeTitle.replace(/'/g, "\\'")}', 'Sacred Heart Convent Mathura', '${safeDesc.replace(/'/g, "\\'")}', '${safeImg.replace(/'/g, "\\'")}')">
              <img src="${safeImg}" alt="${safeTitle}" />
              <div class="gallery-caption">${safeTitle}</div>
            </div>
          `;
        }).join("");
        if (window.innerWidth <= 1024) {
          galGrid.scrollBy({ left: 220, behavior: "smooth" });
          if (galGrid.scrollLeft + galGrid.clientWidth >= galGrid.scrollWidth - 20) {
            galGrid.scrollTo({ left: 0, behavior: "smooth" });
          }
        }
      }
    }, 3600);
    activeTimers.push(gTimer);
  }
}

// =========================================================
// REVIEWS
// =========================================================
function renderReviews() {
  const sorted = [...reviewsData].sort((a, b) => {
    if ((b.featured ? 1 : 0) !== (a.featured ? 1 : 0)) return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    if (b.rating !== a.rating) return b.rating - a.rating;
    return (b.createdAt || 0) - (a.createdAt || 0);
  });

  const createCardHTML = r => {
    const stars = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);
    return `
      <div class="review-card">
        <div>
          <div class="review-stars">${stars}</div>
          ${r.teacherName ? `<div class="review-teacher-tag"><i class="fas fa-chalkboard-teacher"></i> Teacher: ${escapeHTML(r.teacherName)}</div>` : ""}
          <p class="review-body">“${escapeHTML(r.text)}”</p>
        </div>
        <div class="review-author">
          <div>
            <strong>${escapeHTML(r.name)}</strong>
            <span>${escapeHTML(r.studentClass || "Student / Visitor")} • ${escapeHTML(r.city)}</span>
          </div>
          <i class="fas fa-quote-right" style="color: #e5e7eb; font-size: 1.3rem;"></i>
        </div>
      </div>
    `;
  };

  document.getElementById("homeReviewsGrid").innerHTML = sorted.slice(0, 3).map(createCardHTML).join("");
  document.getElementById("fullReviewsGrid").innerHTML = sorted.map(createCardHTML).join("");
  document.getElementById("totalReviewsCount").textContent = sorted.length;
}

const ratingLabels = {
  1: "1 / 5 - Needs Improvement",
  2: "2 / 5 - Fair",
  3: "3 / 5 - Good",
  4: "4 / 5 - Very Good",
  5: "5 / 5 - Excellent"
};

const starBtns = document.querySelectorAll(".star-btn");
starBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const val = parseInt(btn.dataset.val, 10);
    document.getElementById("revRating").value = val;
    document.getElementById("ratingLabel").textContent = ratingLabels[val];
    starBtns.forEach(s => {
      s.classList.remove("active");
      void s.offsetWidth;
      if (parseInt(s.dataset.val, 10) <= val) s.classList.add("active");
    });
  });
});

document.getElementById("reviewForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const newReview = {
    id: "rev_" + Date.now(),
    name: document.getElementById("revName").value.trim(),
    city: document.getElementById("revCity").value.trim(),
    studentClass: document.getElementById("revClass").value.trim(),
    teacherName: document.getElementById("revTeacher").value.trim(),
    rating: parseInt(document.getElementById("revRating").value, 10),
    text: document.getElementById("revText").value.trim(),
    featured: true,
    createdAt: Date.now()
  };
  reviewsData.unshift(newReview);
  await saveAllState();
  renderReviews();
  e.target.reset();
  document.getElementById("revRating").value = 5;
  document.getElementById("ratingLabel").textContent = ratingLabels[5];
  starBtns.forEach(s => s.classList.add("active"));
  showToast("Thank you! Your review has been published.");
});

// =========================================================
// CONTACT PAGE FORM & CAPTCHA
// =========================================================
let contactCaptchaCode = "XWfOI9";
function generateContactCaptcha() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  contactCaptchaCode = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  document.getElementById("contactCaptchaText").textContent = contactCaptchaCode;
}
generateContactCaptcha();

document.getElementById("refreshContactCaptcha").addEventListener("click", generateContactCaptcha);
document.getElementById("contactCaptchaText").addEventListener("click", generateContactCaptcha);

document.getElementById("contactPageForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const entered = document.getElementById("contactCaptchaInput").value.trim();
  if (entered !== contactCaptchaCode) {
    showToast("Incorrect Captcha code. Please try again.");
    generateContactCaptcha();
    return;
  }

  const msgPayload = {
    name: document.getElementById("contactName").value.trim(),
    subject: document.getElementById("contactSubject").value.trim(),
    email: document.getElementById("contactEmail").value.trim(),
    phone: document.getElementById("contactPhone").value.trim(),
    message: document.getElementById("contactMessage").value.trim(),
    createdAt: Date.now()
  };

  if (db) {
    try { await db.collection("contact_messages").add(msgPayload); } catch (err) {}
  }

  e.target.reset();
  generateContactCaptcha();
  showToast("Thank you! Your message has been sent to Sacred Heart Convent School, Mathura.");
});

// =========================================================
// ADMIN LOGIN (Triple-Click Principal Image -> adminshs)
// =========================================================
let clickCount = 0;
let clickTimer = null;
document.getElementById("principalTrigger").addEventListener("click", () => {
  clickCount++;
  clearTimeout(clickTimer);
  if (clickCount === 3) {
    clickCount = 0;
    generateCaptcha();
    document.getElementById("adminLoginModal").classList.add("open");
  } else {
    clickTimer = setTimeout(() => { clickCount = 0; }, 650);
  }
});

let currentCaptcha = "";
function generateCaptcha() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  currentCaptcha = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  document.getElementById("captchaDisplay").textContent = currentCaptcha;
  document.getElementById("captchaInput").value = "";
}

document.getElementById("refreshCaptchaBtn").addEventListener("click", generateCaptcha);
document.getElementById("closeLoginModal").addEventListener("click", () => {
  document.getElementById("adminLoginModal").classList.remove("open");
});

document.getElementById("adminLoginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const user = document.getElementById("adminUsername").value.trim().toLowerCase();
  const code = document.getElementById("captchaInput").value.trim().toUpperCase();
  if (user !== "adminshs") {
    showToast("Invalid Admin Name.");
    return;
  }
  if (code !== currentCaptcha) {
    showToast("Incorrect reCAPTCHA code.");
    generateCaptcha();
    return;
  }
  document.getElementById("adminLoginModal").classList.remove("open");
  openAdminDashboard();
  showToast("Welcome, adminshs!");
});

// Cloudinary Upload Helper
async function uploadImageToCloudinary(file) {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
  try {
    const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
      method: "POST",
      body: fd
    });
    if (!res.ok) throw new Error("Upload error");
    const data = await res.json();
    return data.secure_url;
  } catch (err) {
    return await new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  }
}

// =========================================================
// ADMIN DASHBOARD CONTROLS
// =========================================================
function openAdminDashboard() {
  document.getElementById("editPrincipalName").value = principalData.name;
  document.getElementById("editPrincipalQuote").value = principalData.quote;
  document.getElementById("editPrincipalText").value = principalData.text;
  document.getElementById("editPrincipalSubText").value = principalData.subText;
  renderAdminSegmentsOrder();
  populateSegmentDropdown();
  renderAdminSegmentItems();
  renderAdminAnnouncements();
  renderAdminReviews();
  document.getElementById("adminDashboardModal").classList.add("open");
}

document.getElementById("closeAdminDashboard").addEventListener("click", () => {
  document.getElementById("adminDashboardModal").classList.remove("open");
});

document.querySelectorAll(".admin-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".admin-tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".admin-panel-view").forEach(v => v.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

document.getElementById("newSegMode").addEventListener("change", function () {
  document.getElementById("singleModeFields").style.display = this.value === "moving-cards" ? "none" : "block";
});

document.getElementById("createSegmentForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("newSegTitle").value.trim();
  const subtitle = document.getElementById("newSegSubtitle").value.trim();
  const mode = document.getElementById("newSegMode").value;
  const cardStyle = document.getElementById("newSegCardStyle").value;
  const message = document.getElementById("newSegMessage").value.trim();
  const file = document.getElementById("newSegFile").files[0];
  let singleImage = document.getElementById("newSegImgUrl").value.trim();

  if (file) singleImage = await uploadImageToCloudinary(file);

  const newSeg = {
    id: "seg_" + Date.now(),
    title,
    subtitle,
    mode,
    cardStyle,
    message,
    singleImage,
    items: []
  };

  segmentsData.push(newSeg);
  await saveAllState();
  renderDynamicSegments();
  renderAdminSegmentsOrder();
  populateSegmentDropdown();
  e.target.reset();
  document.getElementById("singleModeFields").style.display = "none";
  showToast(`Section "${title}" added!`);
});

function renderAdminSegmentsOrder() {
  const container = document.getElementById("adminSegmentsOrderList");
  container.innerHTML = segmentsData.map((seg, idx) => `
    <div class="admin-list-item">
      <div>
        <strong>${idx + 1}. ${escapeHTML(seg.title)}</strong>
        <div style="font-size: 0.78rem; color: var(--text-muted);">
          Mode: ${escapeHTML(seg.mode)} ${seg.mode === "moving-cards" ? `(${seg.items.length} items)` : ""}
        </div>
      </div>
      <div style="display: flex; gap: 6px;">
        <button type="button" class="btn btn-primary" style="padding: 5px 10px; font-size: 0.78rem;" onclick="moveSegment(${idx}, -1)" ${idx === 0 ? "disabled" : ""}>
          <i class="fas fa-arrow-up"></i> Up
        </button>
        <button type="button" class="btn btn-primary" style="padding: 5px 10px; font-size: 0.78rem;" onclick="moveSegment(${idx}, 1)" ${idx === segmentsData.length - 1 ? "disabled" : ""}>
          <i class="fas fa-arrow-down"></i> Down
        </button>
        <button type="button" class="btn btn-maroon" style="padding: 5px 10px; font-size: 0.78rem;" onclick="deleteSegment('${seg.id}')">
          Delete
        </button>
      </div>
    </div>
  `).join("");
}

window.moveSegment = async function (idx, dir) {
  const target = idx + dir;
  if (target < 0 || target >= segmentsData.length) return;
  const temp = segmentsData[idx];
  segmentsData[idx] = segmentsData[target];
  segmentsData[target] = temp;
  await saveAllState();
  renderDynamicSegments();
  renderAdminSegmentsOrder();
  populateSegmentDropdown();
  showToast("Section position updated.");
};

window.deleteSegment = async function (id) {
  segmentsData = segmentsData.filter(s => s.id !== id);
  await saveAllState();
  renderDynamicSegments();
  renderAdminSegmentsOrder();
  populateSegmentDropdown();
  showToast("Section removed.");
};

function populateSegmentDropdown() {
  const sel = document.getElementById("targetSegmentSelect");
  const cardSegs = segmentsData.filter(s => s.mode === "moving-cards");
  sel.innerHTML = cardSegs.map(s => `<option value="${escapeHTML(s.id)}">${escapeHTML(s.title)}</option>`).join("");
  renderAdminSegmentItems();
}

document.getElementById("targetSegmentSelect").addEventListener("change", renderAdminSegmentItems);

document.getElementById("addSegmentItemForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const segId = document.getElementById("targetSegmentSelect").value;
  const seg = segmentsData.find(s => s.id === segId);
  if (!seg) return;

  const saveBtn = document.getElementById("saveItemBtn");
  saveBtn.disabled = true;
  saveBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Saving...`;

  try {
    const editId = document.getElementById("editItemId").value;
    const name = document.getElementById("itemNameInput").value.trim();
    const sub = document.getElementById("itemSubInput").value.trim();
    const desc = document.getElementById("itemDescInput").value.trim();
    const file = document.getElementById("itemFileInput").files[0];
    let image = document.getElementById("itemUrlInput").value.trim();

    if (file) image = await uploadImageToCloudinary(file);

    if (editId) {
      const idx = seg.items.findIndex(i => i.id === editId);
      if (idx > -1) {
        seg.items[idx] = {
          ...seg.items[idx],
          name,
          sub,
          desc,
          image: image || seg.items[idx].image
        };
      }
    } else {
      seg.items.push({
        id: "itm_" + Date.now(),
        name,
        sub,
        desc,
        image: image || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6e113c&color=fff&size=400`
      });
    }

    await saveAllState();
    renderDynamicSegments();
    renderAdminSegmentItems();
    renderAdminSegmentsOrder();
    resetItemForm();
    showToast("Entry saved!");
  } finally {
    saveBtn.disabled = false;
    saveBtn.innerHTML = `<i class="fas fa-save"></i> Save Entry`;
  }
});

function resetItemForm() {
  document.getElementById("addSegmentItemForm").reset();
  document.getElementById("editItemId").value = "";
  document.getElementById("itemFormHeading").textContent = "Add Entry to Selected Section";
  document.getElementById("cancelItemEditBtn").style.display = "none";
}

document.getElementById("cancelItemEditBtn").addEventListener("click", resetItemForm);

function renderAdminSegmentItems() {
  const segId = document.getElementById("targetSegmentSelect").value;
  const seg = segmentsData.find(s => s.id === segId);
  const container = document.getElementById("adminSegmentItemsList");
  if (!seg || !seg.items.length) {
    container.innerHTML = `<p style="font-size:0.84rem; color:var(--text-muted);">No entries in this section yet.</p>`;
    return;
  }
  container.innerHTML = seg.items.map(item => `
    <div class="admin-list-item">
      <div style="display: flex; align-items: center; gap: 12px;">
        <img src="${escapeHTML(item.image)}" alt="" style="width: 44px; height: 44px; border-radius: 50%; object-fit: cover;" />
        <div>
          <strong>${escapeHTML(item.name)}</strong>
          <div style="font-size: 0.78rem; color: var(--text-muted);">${escapeHTML(item.sub)} • ${escapeHTML(item.desc)}</div>
        </div>
      </div>
      <div style="display: flex; gap: 6px;">
        <button type="button" class="btn btn-primary" style="padding: 5px 10px; font-size: 0.78rem;" onclick="editSegmentItem('${seg.id}', '${item.id}')">Edit</button>
        <button type="button" class="btn btn-maroon" style="padding: 5px 10px; font-size: 0.78rem;" onclick="deleteSegmentItem('${seg.id}', '${item.id}')">Delete</button>
      </div>
    </div>
  `).join("");
}

window.editSegmentItem = function (segId, itemId) {
  const seg = segmentsData.find(s => s.id === segId);
  const item = seg?.items.find(i => i.id === itemId);
  if (!item) return;
  document.getElementById("editItemId").value = item.id;
  document.getElementById("itemNameInput").value = item.name;
  document.getElementById("itemSubInput").value = item.sub;
  document.getElementById("itemDescInput").value = item.desc;
  document.getElementById("itemUrlInput").value = item.image;
  document.getElementById("itemFormHeading").textContent = "Edit Entry";
  document.getElementById("cancelItemEditBtn").style.display = "inline-flex";
};

window.deleteSegmentItem = async function (segId, itemId) {
  const seg = segmentsData.find(s => s.id === segId);
  if (!seg) return;
  seg.items = seg.items.filter(i => i.id !== itemId);
  await saveAllState();
  renderDynamicSegments();
  renderAdminSegmentItems();
  renderAdminSegmentsOrder();
  showToast("Entry deleted.");
};

document.getElementById("addAnnouncementForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  announcementsData.unshift({
    id: "ann_" + Date.now(),
    day: document.getElementById("annDayInput").value.trim(),
    month: document.getElementById("annMonthInput").value.trim().toUpperCase(),
    title: document.getElementById("annTitleInput").value.trim(),
    desc: document.getElementById("annDescInput").value.trim()
  });
  await saveAllState();
  renderAnnouncements();
  renderAdminAnnouncements();
  e.target.reset();
  showToast("Announcement published!");
});

function renderAdminAnnouncements() {
  const container = document.getElementById("adminAnnouncementsList");
  container.innerHTML = announcementsData.map(a => `
    <div class="admin-list-item">
      <div>
        <strong>${escapeHTML(a.day)} ${escapeHTML(a.month)} — ${escapeHTML(a.title)}</strong>
        <div style="font-size: 0.78rem; color: var(--text-muted);">${escapeHTML(a.desc)}</div>
      </div>
      <button type="button" class="btn btn-maroon" style="padding: 5px 10px; font-size: 0.78rem;" onclick="deleteAnnouncement('${a.id}')">Delete</button>
    </div>
  `).join("");
}

window.deleteAnnouncement = async function (id) {
  announcementsData = announcementsData.filter(a => a.id !== id);
  await saveAllState();
  renderAnnouncements();
  renderAdminAnnouncements();
  showToast("Announcement removed.");
};

document.getElementById("adminPrincipalForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  principalData = {
    name: document.getElementById("editPrincipalName").value.trim(),
    quote: document.getElementById("editPrincipalQuote").value.trim(),
    text: document.getElementById("editPrincipalText").value.trim(),
    subText: document.getElementById("editPrincipalSubText").value.trim()
  };
  await saveAllState();
  renderPrincipal();
  showToast("Principal's Desk updated!");
});

function renderAdminReviews() {
  const container = document.getElementById("adminReviewsList");
  container.innerHTML = reviewsData.map(r => `
    <div class="admin-list-item" style="flex-direction: column; align-items: stretch;">
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">
        <div>
          <strong>${escapeHTML(r.name)}</strong> (${escapeHTML(r.city)}) • ${"★".repeat(r.rating)}
          ${r.featured ? `<span style="background:#dcfce7; color:#166534; font-size:0.72rem; padding:2px 8px; border-radius:99px; margin-left:6px;">Home Featured</span>` : ""}
        </div>
        <div style="display: flex; gap: 6px;">
          <button type="button" class="btn btn-primary" style="padding: 5px 10px; font-size: 0.78rem;" onclick="toggleFeatureReview('${r.id}')">
            ${r.featured ? "Unfeature" : "Feature Top 3"}
          </button>
          <button type="button" class="btn btn-primary" style="padding: 5px 10px; font-size: 0.78rem;" onclick="editReviewText('${r.id}')">Edit</button>
          <button type="button" class="btn btn-maroon" style="padding: 5px 10px; font-size: 0.78rem;" onclick="deleteReview('${r.id}')">Delete</button>
        </div>
      </div>
      <p style="font-size: 0.84rem; color: #374151; margin-top: 6px;">“${escapeHTML(r.text)}”</p>
    </div>
  `).join("");
}

window.toggleFeatureReview = async function (id) {
  const idx = reviewsData.findIndex(r => r.id === id);
  if (idx > -1) {
    reviewsData[idx].featured = !reviewsData[idx].featured;
    await saveAllState();
    renderReviews();
    renderAdminReviews();
  }
};

window.editReviewText = async function (id) {
  const idx = reviewsData.findIndex(r => r.id === id);
  if (idx === -1) return;
  const updated = prompt("Edit review text:", reviewsData[idx].text);
  if (updated !== null && updated.trim() !== "") {
    reviewsData[idx].text = updated.trim();
    await saveAllState();
    renderReviews();
    renderAdminReviews();
    showToast("Review updated.");
  }
};

window.deleteReview = async function (id) {
  reviewsData = reviewsData.filter(r => r.id !== id);
  await saveAllState();
  renderReviews();
  renderAdminReviews();
  showToast("Review deleted.");
};

// Mobile Menu Toggle
document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// Fade-In Scroll Observer
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

function renderAll() {
  renderPrincipal();
  renderAnnouncements();
  renderDynamicSegments();
  renderGallery();
  renderReviews();
}

renderAll();
loadFromFirestore();

const initialRoute = window.location.hash.replace("#", "") || "home";
if (initialRoute !== "home") {
  navigateTo(initialRoute, false);
}
