// CITY COORDINATES DATABASE
const cities = {
  jakarta: { name: "DKI Jakarta", lat: -6.2088, lng: 106.8456, tz: 7 },
  bandung: { name: "Bandung", lat: -6.9175, lng: 107.6191, tz: 7 },
  surabaya: { name: "Surabaya", lat: -7.2575, lng: 112.7521, tz: 7 },
  medan: { name: "Medan", lat: 3.5952, lng: 98.6722, tz: 7 },
  makassar: { name: "Makassar", lat: -5.1477, lng: 119.4327, tz: 8 },
  yogyakarta: { name: "Yogyakarta", lat: -7.7956, lng: 110.3695, tz: 7 },
  semarang: { name: "Semarang", lat: -6.9932, lng: 110.4203, tz: 7 },
  surakarta: { name: "Surakarta", lat: -7.5755, lng: 110.8243, tz: 7 },
  malang: { name: "Malang", lat: -7.9839, lng: 112.6214, tz: 7 },
  denpasar: { name: "Denpasar", lat: -8.6705, lng: 115.2126, tz: 8 },
  aceh: { name: "Banda Aceh", lat: 5.5483, lng: 95.3238, tz: 7 },
  padang: { name: "Padang", lat: -0.9471, lng: 100.4173, tz: 7 },
  palembang: { name: "Palembang", lat: -2.9909, lng: 104.7566, tz: 7 },
  banjarmasin: { name: "Banjarmasin", lat: -3.3186, lng: 114.5944, tz: 8 },
  samarinda: { name: "Samarinda", lat: -0.4949, lng: 117.1493, tz: 8 },
  manado: { name: "Manado", lat: 1.4748, lng: 124.8421, tz: 8 },
  ambon: { name: "Ambon", lat: -3.6954, lng: 128.1814, tz: 9 },
  jayapura: { name: "Jayapura", lat: -2.5489, lng: 140.7178, tz: 9 }
};

// STATE
let currentCity = "jakarta";
let customCoords = null; // Used if GPS is active
let activeTab = "jadwal";
let activeFardhuNiat = "Subuh";
let activeNiatRole = "sendiri"; // sendiri, makmum, imam
let nextPrayerTimer = null;

// TASBIH STATE
let tasbihCount = 0;
let tasbihTarget = 33;
let soundEnabled = true;
let hapticEnabled = true;
let activeDzikirName = "Subhanallah";

// INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
  initUI();
  setupNavigation();
  setupEventListeners();
  loadStaticContent();
  calculateAndDisplayPrayerTimes();
  startNextPrayerCountdown();
  initTasbih();
  lucide.createIcons();
});

// SYSTEM INITIALIZATION
function initUI() {
  // Theme Setup
  const savedTheme = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  // Time & Date Display
  updateHeaderDate();
  setInterval(updateHeaderDate, 60000); // Update time every minute
}

// UPDATE HEADER DATE (Hijri Approximation + Latin)
function updateHeaderDate() {
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const today = new Date();
  
  // Format Indonesian Date
  const dateStr = today.toLocaleDateString('id-ID', options);
  
  // Simple Hijri Approximation (Estimated)
  const hijriStr = getHijriDate(today);
  
  document.getElementById("date-display").innerHTML = `${dateStr} &bull; ${hijriStr}`;
}

// SIMPLE MATHEMATICAL HIJRI CALENDAR APPROXIMATION
function getHijriDate(date) {
  // Simple Islamic calendar converter formula
  let jd = 0;
  let year = date.getFullYear();
  let month = date.getMonth() + 1;
  let day = date.getDate();
  
  if (month < 3) {
    year -= 1;
    month += 12;
  }
  
  let A = Math.floor(year / 100);
  let B = Math.floor(A / 4);
  let C = 2 - A + B;
  let E = Math.floor(365.25 * (year + 4716));
  let F = Math.floor(30.6001 * (month + 1));
  jd = C + day + E + F - 1524.5;
  
  let epoch = 1948439.5;
  let step = jd - epoch;
  let cycle = Math.floor(step / 10631);
  let rem = step % 10631;
  let hYear = Math.floor(rem / 354.36667);
  let remDays = rem - Math.round(hYear * 354.36667);
  
  let hijriYear = cycle * 30 + hYear + 1;
  let hijriMonth = Math.floor(remDays / 29.5);
  if (hijriMonth > 11) hijriMonth = 11;
  let hijriDay = Math.round(remDays - hijriMonth * 29.5) + 1;
  
  const hijriMonths = [
    "Muharram", "Safar", "Rabi'ul Awal", "Rabi'ul Akhir",
    "Jumadil Awal", "Jumadil Akhir", "Rajab", "Sya'ban",
    "Ramadhan", "Syawal", "Dzulqa'dah", "Dzulhijjah"
  ];
  
  return `${hijriDay} ${hijriMonths[hijriMonth]} ${hijriYear} H`;
}

// NAVIGATION HANDLERS (SPA TABS)
function setupNavigation() {
  const sidebarLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".tab-content");
  const menuToggle = document.getElementById("menu-toggle");
  const sidebar = document.querySelector(".sidebar");
  
  // Create overlay element
  const overlay = document.createElement("div");
  overlay.className = "sidebar-overlay";
  document.body.appendChild(overlay);

  function switchTab(tabId) {
    // Update links
    sidebarLinks.forEach(link => {
      if (link.getAttribute("data-tab") === tabId) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });

    // Update sections
    sections.forEach(sec => {
      if (sec.id === `sect-${tabId}`) {
        sec.classList.add("active");
      } else {
        sec.classList.remove("active");
      }
    });

    // Update header title
    const tabNameMap = {
      jadwal: "Jadwal Sholat & Doa",
      wudu: "Panduan Bersuci & Wudu",
      sholat: "Panduan Sholat Fardhu",
      sunnah: "Tuntunan Sholat Sunnah",
      jamak: "Jamak & Qoshor",
      dzikir: "Wirid & Doa Setelah Sholat",
      tasbih: "Tasbih Digital"
    };
    document.getElementById("page-title").textContent = tabNameMap[tabId] || "Tuntunan Sholat";
    activeTab = tabId;

    // Reset Search Results on navigation
    document.getElementById("global-search").value = "";
    document.getElementById("search-results").classList.add("hidden");
    
    // Close mobile menu
    sidebar.classList.remove("open");
    overlay.classList.remove("open");

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Handle sidebar navigation clicks
  sidebarLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const tabId = link.getAttribute("data-tab");
      window.location.hash = tabId;
      switchTab(tabId);
    });
  });

  // Mobile Menu Toggle
  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.add("open");
      overlay.classList.add("open");
    });
  }

  overlay.addEventListener("click", () => {
    sidebar.classList.remove("open");
    overlay.classList.remove("open");
  });

  // Subtab Navigation
  const subNavContainers = document.querySelectorAll(".tab-content");
  subNavContainers.forEach(container => {
    const subTabBtns = container.querySelectorAll(".tab-sub-nav .sub-nav-btn");
    subTabBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const subTabId = btn.getAttribute("data-subtab");
        
        // Deactivate all sibling buttons
        btn.parentElement.querySelectorAll(".sub-nav-btn").forEach(sBtn => {
          sBtn.classList.remove("active");
        });
        btn.classList.add("active");

        // Show corresponding subtab content
        const subtabContents = btn.closest(".tab-content").querySelectorAll(".subtab-content");
        subtabContents.forEach(content => {
          if (content.id === subTabId) {
            content.classList.add("active");
          } else {
            content.classList.remove("active");
          }
        });
      });
    });
  });

  // Check URL Hash on load
  const hash = window.location.hash.substring(1);
  if (hash && tabNameMap[hash]) {
    switchTab(hash);
  }
}

// SETUP EVENT LISTENERS
function setupEventListeners() {
  // Theme Toggle
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
    updateThemeIcon(nextTheme);
  });

  // Location selector change
  document.getElementById("city-select").addEventListener("change", (e) => {
    currentCity = e.target.value;
    customCoords = null;
    calculateAndDisplayPrayerTimes();
  });

  // GPS Button click
  document.getElementById("gps-btn").addEventListener("click", () => {
    const gpsBtn = document.getElementById("gps-btn");
    const originalText = gpsBtn.innerHTML;
    gpsBtn.innerHTML = `<i data-lucide="loader" class="animate-spin"></i> <span>Mencari GPS...</span>`;
    lucide.createIcons();

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          customCoords = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            name: "Lokasi GPS Anda"
          };
          gpsBtn.innerHTML = `<i data-lucide="check"></i> <span>GPS Aktif</span>`;
          lucide.createIcons();
          calculateAndDisplayPrayerTimes();
        },
        (error) => {
          alert("Gagal mendeteksi lokasi GPS. Pastikan izin lokasi aktif.");
          gpsBtn.innerHTML = originalText;
          lucide.createIcons();
        }
      );
    } else {
      alert("Browser Anda tidak mendukung Geolocation.");
      gpsBtn.innerHTML = originalText;
      lucide.createIcons();
    }
  });

  // Fardhu Niat badge selection
  document.getElementById("niat-fardhu-badges").addEventListener("click", (e) => {
    if (e.target.classList.contains("badge-btn")) {
      document.querySelectorAll("#niat-fardhu-badges .badge-btn").forEach(btn => btn.classList.remove("active"));
      e.target.classList.add("active");
      activeFardhuNiat = e.target.getAttribute("data-niat");
      updateFardhuNiatCard();
    }
  });

  // Fardhu Niat Role selection
  document.querySelectorAll(".niat-role-toggle .role-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".niat-role-toggle .role-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeNiatRole = btn.getAttribute("data-role");
      updateFardhuNiatCard();
    });
  });

  // Global search input
  const searchInput = document.getElementById("global-search");
  searchInput.addEventListener("input", (e) => {
    performGlobalSearch(e.target.value.trim());
  });
}

function updateThemeIcon(theme) {
  const icon = document.getElementById("theme-icon");
  if (theme === "light") {
    icon.setAttribute("data-lucide", "moon");
  } else {
    icon.setAttribute("data-lucide", "sun");
  }
  lucide.createIcons();
}

// LOAD ALL CONTENT FROM DATA.JS TO THE UI DYNAMICALLY
function loadStaticContent() {
  // 1. Wudu Syarat
  const syaratList = document.getElementById("wudu-syarat-list");
  syaratList.innerHTML = prayerData.wudu.syarat.map(item => `<li>${item}</li>`).join("");

  // 2. Wudu Rukun Accordion
  const rukunAcc = document.getElementById("wudu-rukun-accordion");
  rukunAcc.innerHTML = prayerData.wudu.rukun.map((item, idx) => `
    <div class="accordion-item" id="wudu-r-${idx}">
      <button class="accordion-trigger">
        <span>${item.nama}</span>
        <i data-lucide="chevron-down"></i>
      </button>
      <div class="accordion-content">
        <div class="accordion-body">
          <p>${item.penjelasan}</p>
          ${item.arab ? `
            <p class="arabic-text">${item.arab}</p>
            <p class="latin-text">${item.latin}</p>
            <p class="translation-text"><strong>Terjemahan:</strong> ${item.arti}</p>
          ` : ''}
        </div>
      </div>
    </div>
  `).join("");
  setupAccordionLogic(rukunAcc);

  // 3. Wudu Batal
  const batalList = document.getElementById("wudu-batal-list");
  batalList.innerHTML = prayerData.wudu.batal.map(item => `<li>${item}</li>`).join("");

  // 4. Wudu Tata Cara Steps
  const wuduSteps = document.getElementById("wudu-tata-cara-container");
  wuduSteps.innerHTML = prayerData.wudu.tataCara.map(step => `
    <div class="step-card glass-card">
      <div class="step-number-badge">${step.langkah}</div>
      <div class="step-content">
        <h3>${step.judul}</h3>
        <p>${step.deskripsi}</p>
        ${step.arab ? `
          <p class="arabic-text">${step.arab}</p>
          <p class="latin-text">${step.latin}</p>
          ${step.arti ? `<p class="translation-text"><strong>Terjemahan:</strong> ${step.arti}</p>` : ''}
        ` : ''}
      </div>
    </div>
  `).join("");

  // 5. Sholat Fardhu Ketentuan (Syarat Wajib)
  document.getElementById("sholat-syarat-wajib-list").innerHTML = 
    prayerData.sholat.syaratWajib.map(item => `<li>${item}</li>`).join("");

  // 6. Sholat Fardhu Ketentuan (Syarat Sah)
  document.getElementById("sholat-syarat-sah-list").innerHTML = 
    prayerData.sholat.syaratSah.map(item => `<li>${item}</li>`).join("");

  // 7. Sholat Fardhu Ketentuan (Batal)
  document.getElementById("sholat-batal-list").innerHTML = 
    prayerData.sholat.batal.map(item => `<li>${item}</li>`).join("");

  // 8. 13 Rukun Sholat Timeline
  const rukunTimeline = document.getElementById("sholat-rukun-container");
  rukunTimeline.innerHTML = prayerData.sholat.rukun.map(r => `
    <div class="rukun-timeline-item">
      <div class="rukun-dot">${r.nomor}</div>
      <div class="rukun-card">
        <div class="rukun-header">
          <div class="rukun-title">${r.nama}</div>
          <div class="rukun-type-tag">${r.tipe}</div>
        </div>
        <p class="rukun-desc">${r.penjelasan}</p>
        ${r.arab ? `
          <p class="arabic-text text-center">${r.arab}</p>
          <p class="latin-text">${r.latin}</p>
          <p class="translation-text">${r.arti}</p>
        ` : ''}
      </div>
    </div>
  `).join("");

  // 9. Fardhu Niat Selection Badges
  const niatBadges = document.getElementById("niat-fardhu-badges");
  niatBadges.innerHTML = prayerData.sholat.fardhu.map((f, idx) => `
    <button class="badge-btn ${idx === 0 ? 'active' : ''}" data-niat="${f.nama}">${f.nama}</button>
  `).join("");
  updateFardhuNiatCard(); // Initial render of niat card

  // 10. Bacaan & Gerakan Sholat
  const bacaanContainer = document.getElementById("sholat-bacaan-container");
  bacaanContainer.innerHTML = prayerData.sholat.bacaanGerakan.map(b => `
    <div class="bacaan-card">
      <h4 class="bacaan-step-title">${b.nama}</h4>
      <p class="bacaan-step-desc">${b.deskripsi}</p>
      ${b.doa ? b.doa.map(d => `
        <div class="doa-section">
          <p class="arabic-text">${d.arab}</p>
          <p class="latin-text">${d.latin}</p>
          <p class="translation-text">${d.arti}</p>
        </div>
      `).join("") : ""}
    </div>
  `).join("");

  // 11. Sholat Sunnah Accordion list
  const sunnahContainer = document.getElementById("sunnah-accordion-container");
  sunnahContainer.innerHTML = prayerData.sholatSunnah.map((s, idx) => `
    <div class="sunnah-card" id="sunnah-${idx}">
      <div class="sunnah-head">
        <div class="sunnah-title-group">
          <h3>${s.nama}</h3>
          <p>${s.deskripsi.substring(0, 80)}...</p>
        </div>
        <i data-lucide="chevron-down" class="sunnah-toggle-icon"></i>
      </div>
      <div class="sunnah-content">
        <div class="sunnah-body">
          <div>
            <div class="sunnah-section-title">
              <i data-lucide="info"></i>
              <span>Deskripsi Lengkap</span>
            </div>
            <p class="sunnah-desc-text">${s.deskripsi}</p>
          </div>
          <div>
            <div class="sunnah-section-title">
              <i data-lucide="activity"></i>
              <span>Tata Cara</span>
            </div>
            <p class="sunnah-tata-cara">${s.tataCara}</p>
          </div>
          ${s.niat ? `
            <div>
              <div class="sunnah-section-title">
                <i data-lucide="feather"></i>
                <span>Niat Sholat</span>
              </div>
              <div class="sunnah-doa-box">
                <p class="arabic-text">${s.niat.arab}</p>
                <p class="latin-text">${s.niat.latin}</p>
                <p class="translation-text"><strong>Terjemahan:</strong> ${s.niat.arti}</p>
              </div>
            </div>
          ` : ''}
          ${s.doa ? `
            <div>
              <div class="sunnah-section-title">
                <i data-lucide="book-open"></i>
                <span>Doa Khusus</span>
              </div>
              <div class="sunnah-doa-box">
                <p class="arabic-text">${s.doa.arab}</p>
                <p class="latin-text">${s.doa.latin}</p>
                <p class="translation-text"><strong>Terjemahan:</strong> ${s.doa.arti}</p>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `).join("");
  setupSunnahAccordionLogic(sunnahContainer);

  // 12. Jamak & Qoshor Rules
  document.getElementById("jamak-penjelasan-text").textContent = prayerData.jamakQoshor.penjelasan;
  document.getElementById("jamak-syarat-safar-list").innerHTML = 
    prayerData.jamakQoshor.syaratSafar.map(item => `<li>${item}</li>`).join("");

  const jqTipeAcc = document.getElementById("jamak-tipe-accordion");
  jqTipeAcc.innerHTML = prayerData.jamakQoshor.jamak.tipe.map((tipe, idx) => `
    <div class="accordion-item" id="jq-tipe-${idx}">
      <button class="accordion-trigger">
        <span>${tipe.nama}</span>
        <i data-lucide="chevron-down"></i>
      </button>
      <div class="accordion-content">
        <div class="accordion-body">
          <p style="margin-bottom: 12px;">${tipe.penjelasan}</p>
          <strong>Syarat-syarat:</strong>
          <ul class="check-list" style="margin-top: 8px;">
            ${tipe.syarat.map(s => `<li>${s}</li>`).join("")}
          </ul>
        </div>
      </div>
    </div>
  `).join("");
  setupAccordionLogic(jqTipeAcc);

  // 13. Jamak & Qoshor Niat Containers
  document.getElementById("jamak-niat-container").innerHTML = prayerData.jamakQoshor.jamak.niat.map(n => `
    <div class="niat-card">
      <div class="niat-card-title">${n.name || n.nama}</div>
      <p class="arabic-text">${n.arab}</p>
      <p class="latin-text">${n.latin}</p>
      <p class="translation-text">${n.arti}</p>
    </div>
  `).join("");

  document.getElementById("qoshor-niat-container").innerHTML = prayerData.jamakQoshor.qoshor.niat.map(n => `
    <div class="niat-card">
      <div class="niat-card-title">${n.name || n.nama}</div>
      <p class="arabic-text">${n.arab}</p>
      <p class="latin-text">${n.latin}</p>
      <p class="translation-text">${n.arti}</p>
    </div>
  `).join("");

  document.getElementById("gabung-niat-container").innerHTML = prayerData.jamakQoshor.jamakQoshorCombine.niat.map(n => `
    <div class="niat-card">
      <div class="niat-card-title">${n.name || n.nama}</div>
      <p class="arabic-text">${n.arabFormatted || n.arab}</p>
      <p class="latin-text">${n.latin}</p>
      <p class="translation-text">${n.arti}</p>
    </div>
  `).join("");

  // 14. Dzikir Wirid List
  const wiridContainer = document.getElementById("dzikir-wirid-container");
  wiridContainer.innerHTML = prayerData.dzikirDoa.dzikir.map((d, idx) => `
    <div class="dzikir-card">
      <div class="dzikir-meta">
        <span class="dzikir-name">${d.nama}</span>
        <button class="dzikir-count-badge" data-dzikir-wirid-count="0" onclick="incrementWiridCount(this)">
          Ketuk: 0
        </button>
      </div>
      <p class="arabic-text font-large text-center">${d.arabFormatted || d.arab}</p>
      <div class="divider"></div>
      <p class="latin-text">${d.latin}</p>
      <p class="translation-text">${d.arti}</p>
    </div>
  `).join("");

  // 15. Dzikir Doa Setelah Sholat Fardhu
  document.getElementById("doa-fardhu-arab").textContent = prayerData.dzikirDoa.doaSetelahSholat.arab;
  document.getElementById("doa-fardhu-latin").textContent = prayerData.dzikirDoa.doaSetelahSholat.latin;
  document.getElementById("doa-fardhu-arti").textContent = prayerData.dzikirDoa.doaSetelahSholat.arti;
}

// TAP HANDLER FOR INDIVIDUAL WIRID ITEMS (FUN ADDITION)
window.incrementWiridCount = function(element) {
  let count = parseInt(element.getAttribute("data-dzikir-wirid-count"));
  count++;
  element.setAttribute("data-dzikir-wirid-count", count);
  element.textContent = `Ketuk: ${count}`;
  playClickSound();
  vibrateDevice(20);
};

// SETUP GENERAL ACCORDIONS
function setupAccordionLogic(container) {
  const items = container.querySelectorAll(".accordion-item");
  items.forEach(item => {
    const trigger = item.querySelector(".accordion-trigger");
    const content = item.querySelector(".accordion-content");
    
    trigger.addEventListener("click", () => {
      const isActive = item.classList.contains("active");
      
      // Close all other items in this accordion
      container.querySelectorAll(".accordion-item").forEach(otherItem => {
        otherItem.classList.remove("active");
        otherItem.querySelector(".accordion-content").style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add("active");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });
}

// SETUP SPECIAL SUNNAH ACCORDIONS WITH SMOOTH SLIDE
function setupSunnahAccordionLogic(container) {
  const cards = container.querySelectorAll(".sunnah-card");
  cards.forEach(card => {
    const head = card.querySelector(".sunnah-head");
    const content = card.querySelector(".sunnah-content");
    
    head.addEventListener("click", () => {
      const isActive = card.classList.contains("active");
      
      // Close all other cards
      cards.forEach(otherCard => {
        otherCard.classList.remove("active");
        otherCard.querySelector(".sunnah-content").style.maxHeight = null;
      });

      if (!isActive) {
        card.classList.add("active");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });
}

// UPDATE FARDHU NIAT DETAILS (SENDIRI / IMAM / MAKMUM)
function updateFardhuNiatCard() {
  const card = document.getElementById("fardhu-niat-card");
  const qunut = document.getElementById("qunut-section");
  const data = prayerData.sholat.fardhu.find(f => f.nama === activeFardhuNiat);

  if (!data) return;
  card.classList.remove("hidden");

  // Title
  document.getElementById("fardhu-niat-title").textContent = `Niat Sholat ${data.nama} (Rakaat: ${data.rakaat})`;

  // Render based on selected role
  let arabText = "", latinText = "", artiText = "";
  if (activeNiatRole === "sendiri") {
    arabText = data.niat.arab;
    latinText = data.niat.latin;
    artiText = data.niat.arti;
  } else if (activeNiatRole === "makmum" && data.niat.makmum) {
    arabText = data.niat.makmum;
    latinText = data.niat.makmumLatin;
    artiText = data.niat.arti.replace("tunai karena Allah", "sebagai makmum, karena Allah");
  } else if (activeNiatRole === "imam" && data.niat.imam) {
    arabText = data.niat.imam;
    latinText = data.niat.imamLatin;
    artiText = data.niat.arti.replace("tunai karena Allah", "sebagai imam, karena Allah");
  } else {
    // Fallback if makmum/imam not defined
    arabText = data.niat.arab;
    latinText = data.niat.latin;
    artiText = data.niat.arti;
  }

  document.getElementById("fardhu-niat-arab").textContent = arabText;
  document.getElementById("fardhu-niat-latin").textContent = latinText;
  document.getElementById("fardhu-niat-arti").textContent = artiText;

  // Show Qunut for Subuh
  if (data.nama === "Subuh" && data.qunut) {
    qunut.classList.remove("hidden");
    document.getElementById("qunut-arab").textContent = data.qunut.arab;
    document.getElementById("qunut-latin").textContent = data.qunut.latin;
    document.getElementById("qunut-arti").textContent = data.qunut.arti;
  } else {
    qunut.classList.add("hidden");
  }
}

// ASTRONOMICAL PRAYER TIMES CALCULATOR (OFFLINE & CUSTOM COORDINATES)
function calculateAndDisplayPrayerTimes() {
  const today = new Date();
  let coords, name, tz;
  
  if (customCoords) {
    coords = customCoords;
    name = customCoords.name;
    // Calculate local timezone from browser
    tz = -(today.getTimezoneOffset() / 60);
  } else {
    const cityData = cities[currentCity];
    coords = { lat: cityData.lat, lng: cityData.lng };
    name = cityData.name;
    tz = cityData.tz;
  }

  // Calculate times
  const times = getPrayerTimes(today, coords.lat, coords.lng, tz);

  // Update DOM
  document.getElementById("current-location").textContent = `${name} (${coords.lat.toFixed(2)}°, ${coords.lng.toFixed(2)}°)`;
  document.getElementById("time-subuh").textContent = times.subuh;
  document.getElementById("time-syuruk").textContent = times.syuruk;
  document.getElementById("time-dzuhur").textContent = times.dzuhur;
  document.getElementById("time-ashar").textContent = times.ashar;
  document.getElementById("time-maghrib").textContent = times.maghrib;
  document.getElementById("time-isya").textContent = times.isya;

  // Store calculated raw times for countdown
  window.currentPrayerTimes = times;
}

// SIMPLIFIED SCIENTIFIC FORMULA FOR PRAYER TIMES CALCULATION
function getPrayerTimes(date, lat, lng, timezone) {
  // Day of year
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  const oneDay = 1000 * 60 * 60 * 24;
  const d = Math.floor(diff / oneDay);

  // Astronomical calculations
  const g = 357.529 + 0.98560028 * d;
  const gRad = g * Math.PI / 180;
  
  const q = 280.459 + 0.98564736 * d;
  const qRad = q * Math.PI / 180;
  
  const L = q + 1.915 * Math.sin(gRad) + 0.020 * Math.sin(2 * gRad);
  const LRad = L * Math.PI / 180;
  
  const e = 23.439 - 0.00000036 * d;
  const eRad = e * Math.PI / 180;
  
  const delta = Math.asin(Math.sin(eRad) * Math.sin(LRad));
  
  const RA = Math.atan2(Math.cos(eRad) * Math.sin(LRad), Math.cos(LRad)) * 180 / Math.PI;
  let RA_adj = RA;
  if (Math.abs(q % 360 - RA % 360) > 90) {
    RA_adj = RA + 180 * Math.round((q - RA) / 180);
  }
  
  const EqT = (q - RA_adj) / 15; // Equation of time in hours
  
  // Dhuhr (Midday) - standard noon
  const Dhuhr = 12 + timezone - lng / 15 - EqT;

  // Sun hour angle calculator
  const hourAngle = (angle, isSunrise) => {
    const angleRad = angle * Math.PI / 180;
    const latRad = lat * Math.PI / 180;
    
    const cosH = (Math.sin(angleRad) - Math.sin(latRad) * Math.sin(delta)) / (Math.cos(latRad) * Math.cos(delta));
    
    if (cosH > 1 || cosH < -1) return null;
    
    const H = Math.acos(cosH) * 180 / Math.PI / 15; // H in hours
    return isSunrise ? Dhuhr - H : Dhuhr + H;
  };

  // Angles:
  // Fajr: -20 degrees below horizon (SIHAT / Kemenag RI standard)
  const Fajr = hourAngle(-20, true);
  
  // Sunrise (Syuruk): -0.833 degrees below horizon (accounts for atmospheric refraction)
  const Sunrise = hourAngle(-0.833, true);
  
  // Asr: Shafi'i calculation (shadow length is 1x object length)
  const latRad = lat * Math.PI / 180;
  const altAsr = Math.atan(1 / (1 + Math.tan(Math.abs(latRad - delta)))) * 180 / Math.PI;
  const Asr = hourAngle(altAsr, false);
  
  // Maghrib: Sunset, -0.833 degrees below horizon
  const Maghrib = hourAngle(-0.833, false);
  
  // Isha: -18 degrees below horizon (Kemenag RI standard)
  const Isha = hourAngle(-18, false);

  // Time format helper with Ihtiyati (+2 minutes standard Indonesian safety buffer)
  const formatTime = (t, bufferMinutes = 2) => {
    if (t === null) return "--:--";
    let adjusted = t + (bufferMinutes / 60);
    let hours = Math.floor(adjusted);
    let minutes = Math.round((adjusted - hours) * 60);
    if (minutes === 60) {
      hours += 1;
      minutes = 0;
    }
    hours = hours % 24;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  };

  return {
    subuh: formatTime(Fajr),
    syuruk: formatTime(Sunrise, 0), // Syuruk doesn't need buffer
    dzuhur: formatTime(Dhuhr),
    ashar: formatTime(Asr),
    maghrib: formatTime(Maghrib),
    isya: formatTime(Isha),
    raw: { Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha }
  };
}

// NEXT PRAYER COUNTDOWN TIMER
function startNextPrayerCountdown() {
  if (nextPrayerTimer) clearInterval(nextPrayerTimer);

  const countdownEl = document.getElementById("next-prayer-countdown");
  const nextNameEl = document.getElementById("next-prayer-name");
  
  function updateCountdown() {
    if (!window.currentPrayerTimes) return;
    
    const now = new Date();
    const times = window.currentPrayerTimes;
    
    // Parse prayer times into target Date objects for today
    const prayerNames = ["subuh", "syuruk", "dzuhur", "ashar", "maghrib", "isya"];
    const targets = prayerNames.map(name => {
      const timeStr = times[name];
      const [h, m] = timeStr.split(":").map(Number);
      const target = new Date();
      target.setHours(h, m, 0, 0);
      return { name: name.toUpperCase(), time: target };
    });

    // Find next prayer
    let nextIndex = targets.findIndex(t => t.time > now);
    
    let nextPrayer;
    if (nextIndex === -1) {
      // If all sholat of today are passed, next is Subuh of tomorrow
      const tomorrowSubuh = new Date(targets[0].time);
      tomorrowSubuh.setDate(tomorrowSubuh.getDate() + 1);
      nextPrayer = { name: "SUBUH (BESOK)", time: tomorrowSubuh };
    } else {
      nextPrayer = targets[nextIndex];
    }

    // Calculate diff
    const diffMs = nextPrayer.time - now;
    
    // Format diff
    const hours = Math.floor(diffMs / 3600000);
    const minutes = Math.floor((diffMs % 3600000) / 60000);
    const seconds = Math.floor((diffMs % 60000) / 1000);

    countdownEl.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    nextNameEl.textContent = nextPrayer.name;

    // Highlight current active prayer card in the grid
    let currentActiveIdx = nextIndex === -1 ? 5 : nextIndex - 1;
    if (currentActiveIdx < 0) currentActiveIdx = 5; // Isha from yesterday/earlier
    
    const gridCards = document.querySelectorAll(".prayer-time-card");
    gridCards.forEach((card, idx) => {
      if (idx === currentActiveIdx) {
        card.classList.add("current");
      } else {
        card.classList.remove("current");
      }
    });
  }

  updateCountdown();
  nextPrayerTimer = setInterval(updateCountdown, 1000);
}

// TASBIH DIGITAL LOGIC
function initTasbih() {
  const countEl = document.getElementById("tasbih-counter");
  const targetLabelEl = document.getElementById("tasbih-target-label");
  const targetSelect = document.getElementById("tasbih-target-select");
  const tasbihBtn = document.getElementById("tasbih-btn");
  const resetBtn = document.getElementById("tasbih-reset-btn");
  const soundToggleBtn = document.getElementById("btn-sound-toggle");
  const vibrateToggleBtn = document.getElementById("btn-vibrate-toggle");
  const currentDzikirLabel = document.getElementById("current-tasbih-dzikir-label");
  
  // Set target selection change
  targetSelect.addEventListener("change", (e) => {
    const val = e.target.value;
    if (val === "unlimited") {
      tasbihTarget = Infinity;
      targetLabelEl.textContent = "/ ∞";
    } else {
      tasbihTarget = parseInt(val);
      targetLabelEl.textContent = `/ ${tasbihTarget}`;
    }
    resetTasbih();
  });

  // Tap button increment
  tasbihBtn.addEventListener("click", () => {
    tasbihCount++;
    countEl.textContent = tasbihCount;
    
    // Add ripple animation
    const ripple = tasbihBtn.querySelector(".btn-ripple");
    ripple.classList.remove("animate");
    void ripple.offsetWidth; // Trigger reflow
    ripple.classList.add("animate");

    playClickSound();
    vibrateDevice(40);

    // Target check
    if (tasbihCount >= tasbihTarget) {
      // Completed round! Play success feedback
      playCompletionAlert();
      vibrateDevice([100, 50, 100]);
      
      // Auto move target or reset
      setTimeout(() => {
        alert(`Alhamdulillah! Anda telah menyelesaikan dzikir ${activeDzikirName} sebanyak ${tasbihTarget} kali.`);
        resetTasbih();
      }, 200);
    }
  });

  // Reset
  resetBtn.addEventListener("click", () => {
    resetTasbih();
  });

  // Sound Toggle
  soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggleBtn.classList.toggle("active", soundEnabled);
    const icon = soundToggleBtn.querySelector("i");
    icon.setAttribute("data-lucide", soundEnabled ? "volume-2" : "volume-x");
    lucide.createIcons();
  });

  // Vibrate Toggle
  vibrateToggleBtn.addEventListener("click", () => {
    hapticEnabled = !hapticEnabled;
    vibrateToggleBtn.classList.toggle("active", hapticEnabled);
  });

  // Quick Dzikir Badges
  document.querySelectorAll(".quick-dzikir-selector .dzikir-badge").forEach(badge => {
    badge.addEventListener("click", (e) => {
      document.querySelectorAll(".quick-dzikir-selector .dzikir-badge").forEach(b => b.classList.remove("active"));
      badge.classList.add("active");
      activeDzikirName = badge.getAttribute("data-dzikir");
      currentDzikirLabel.textContent = activeDzikirName;
      resetTasbih();
    });
  });

  function resetTasbih() {
    tasbihCount = 0;
    countEl.textContent = "0";
  }
}

// WEB AUDIO API CLICK SYNTHESIZER (No external asset needed)
function playClickSound() {
  if (!soundEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.frequency.setValueAtTime(1000, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.04);
    
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
    
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.05);
  } catch (e) {
    console.error("Audio API error", e);
  }
}

// completion alert sound (3 gentle high beeps)
function playCompletionAlert() {
  if (!soundEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    
    const playBeep = (time, freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.06, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);
      osc.start(time);
      osc.stop(time + 0.15);
    };
    
    playBeep(ctx.currentTime, 880);
    playBeep(ctx.currentTime + 0.15, 1100);
    playBeep(ctx.currentTime + 0.30, 1320);
  } catch (e) {
    console.error("Audio API error", e);
  }
}

// HAPTIC FEEDBACK HANDLER
function vibrateDevice(pattern) {
  if (hapticEnabled && navigator.vibrate) {
    navigator.vibrate(pattern);
  }
}

// GLOBAL APP SEARCH ENGINE
function performGlobalSearch(query) {
  const container = document.getElementById("search-results");
  if (!query) {
    container.classList.add("hidden");
    return;
  }

  container.innerHTML = "";
  container.classList.remove("hidden");
  
  const results = [];
  const queryLower = query.toLowerCase();

  // Search Wudu
  prayerData.wudu.syarat.forEach(s => {
    if (s.toLowerCase().includes(queryLower)) {
      results.push({ section: "wudu", sub: "wudu-syarat", title: "Syarat Sah Wudu", text: s });
    }
  });
  
  prayerData.wudu.rukun.forEach(r => {
    if (r.nama.toLowerCase().includes(queryLower) || r.penjelasan.toLowerCase().includes(queryLower)) {
      results.push({ section: "wudu", sub: "wudu-syarat", title: `Rukun Wudu: ${r.nama}`, text: r.penjelasan });
    }
  });

  prayerData.wudu.tataCara.forEach(tc => {
    if (tc.judul.toLowerCase().includes(queryLower) || tc.deskripsi.toLowerCase().includes(queryLower)) {
      results.push({ section: "wudu", sub: "wudu-tata-cara", title: `Tata Cara Wudu: ${tc.judul}`, text: tc.deskripsi });
    }
  });

  // Search Sholat Fardhu
  prayerData.sholat.fardhu.forEach(f => {
    if (f.nama.toLowerCase().includes(queryLower) || f.waktu.toLowerCase().includes(queryLower)) {
      results.push({ section: "sholat", sub: "sholat-bacaan", title: `Sholat Fardhu: ${f.nama}`, text: `Jumlah rakaat: ${f.rakaat}. Waktu: ${f.waktu}` });
    }
  });

  prayerData.sholat.rukun.forEach(r => {
    if (r.nama.toLowerCase().includes(queryLower) || r.penjelasan.toLowerCase().includes(queryLower)) {
      results.push({ section: "sholat", sub: "sholat-rukun", title: `Rukun Sholat: ${r.nama}`, text: r.penjelasan });
    }
  });

  // Search Sholat Sunnah
  prayerData.sholatSunnah.forEach(s => {
    if (s.nama.toLowerCase().includes(queryLower) || s.deskripsi.toLowerCase().includes(queryLower)) {
      results.push({ section: "sunnah", sub: null, title: `Sholat Sunnah: ${s.nama}`, text: s.deskripsi });
    }
  });

  // Search Jamak Qoshor
  if (prayerData.jamakQoshor.penjelasan.toLowerCase().includes(queryLower)) {
    results.push({ section: "jamak", sub: null, title: "Ketentuan Jamak & Qoshor", text: prayerData.jamakQoshor.penjelasan });
  }
  
  prayerData.jamakQoshor.jamak.niat.forEach(n => {
    if (n.nama.toLowerCase().includes(queryLower) || n.arti.toLowerCase().includes(queryLower)) {
      results.push({ section: "jamak", sub: "jq-jamak", title: `Niat Jamak: ${n.nama}`, text: n.arti });
    }
  });

  // Search Dzikir & Doa
  prayerData.dzikirDoa.dzikir.forEach(d => {
    if (d.nama.toLowerCase().includes(queryLower) || d.arti.toLowerCase().includes(queryLower)) {
      results.push({ section: "dzikir", sub: "dzikir-wirid", title: `Wirid: ${d.nama}`, text: d.arti });
    }
  });

  // Render Results (limit to max 5)
  const slicedResults = results.slice(0, 5);
  if (slicedResults.length === 0) {
    container.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 12px 0;">Tidak ada hasil ditemukan.</div>`;
  } else {
    slicedResults.forEach(res => {
      const item = document.createElement("div");
      item.className = "search-result-item";
      item.innerHTML = `
        <div class="result-header">
          <span class="result-title">${res.title}</span>
          <span class="result-tag">${res.section}</span>
        </div>
        <div class="result-text">${res.text}</div>
      `;
      
      // Add navigation trigger on click
      item.addEventListener("click", () => {
        window.location.hash = res.section;
        
        // Find sidebar link and click it
        const link = document.querySelector(`.nav-link[data-tab="${res.section}"]`);
        if (link) link.click();
        
        // Click subtab if specified
        if (res.sub) {
          setTimeout(() => {
            const subBtn = document.querySelector(`[data-subtab="${res.sub}"]`);
            if (subBtn) subBtn.click();
          }, 100);
        }

        // Close search list
        container.classList.add("hidden");
        searchInput.value = "";
      });

      container.appendChild(item);
    });
  }
}
