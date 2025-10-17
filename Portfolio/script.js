// script.js — interactive behaviors
document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  const themeToggle = document.getElementById('themeToggle');
  const backToTop = document.getElementById('backToTop');
  const filters = document.querySelectorAll('.filter');
  const projectsGrid = document.getElementById('projectsGrid');
  const revealElements = document.querySelectorAll('.reveal');
  const yearEl = document.getElementById('year');
  const navLinks = document.querySelectorAll('.nav-link');
  const root = document.documentElement;

  // --- Display current year ---
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // --- Mobile Navigation Toggle ---
  navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    primaryNav.classList.toggle('show', !expanded);
  });

  // --- Smooth Scrolling with Header Offset ---
  const getHeaderHeight = () => {
    const header = document.querySelector('.site-header');
    return header ? header.offsetHeight : 72;
  };

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const y = target.getBoundingClientRect().top + window.scrollY - getHeaderHeight() + 8;
        window.scrollTo({ top: y, behavior: 'smooth' });

        // Close nav on mobile
        if (window.innerWidth < 768) {
          primaryNav.classList.remove('show');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // --- Theme Toggle (Dark/Light) ---
  const storedTheme = localStorage.getItem('theme');
  const applyTheme = (theme) => {
    if (theme === 'light') {
      root.classList.add('light');
      themeToggle.setAttribute('aria-pressed', 'true');
      themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
      root.classList.remove('light');
      themeToggle.setAttribute('aria-pressed', 'false');
      themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
  };

  if (storedTheme) {
    applyTheme(storedTheme);
  } else {
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(prefersLight ? 'light' : 'dark');
  }

  themeToggle?.addEventListener('click', () => {
    const isLight = root.classList.contains('light');
    const nextTheme = isLight ? 'dark' : 'light';
    applyTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
  });

  // --- Scroll Reveal Animation ---
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.querySelectorAll('.skill-fill').forEach(el => {
          const width = el.style.width;
          el.style.width = '0%';
          requestAnimationFrame(() => { el.style.width = width; });
        });
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => io.observe(el));

  // --- Project Filtering ---
  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      const cards = projectsGrid.querySelectorAll('.project-card');

      cards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? 'flex' : 'none';
        card.style.opacity = show ? '1' : '0';
      });
    });
  });

  // --- Back to Top Button ---
  window.addEventListener('scroll', () => {
    if (window.scrollY > 420) {
      backToTop.style.display = 'flex';
    } else {
      backToTop.style.display = 'none';
    }
  });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // --- Contact Form Submission (Simulated) ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const status = contactForm.querySelector('.form-status');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const name = formData.get('name')?.trim();
      const email = formData.get('email')?.trim();
      const message = formData.get('message')?.trim();

      if (!name || !email || !message) {
        status.textContent = 'Please fill out all fields.';
        status.style.color = '#ffbaba';
        return;
      }

      status.textContent = 'Thanks! Your message was received (simulated).';
      status.style.color = '#b7f5d4';
      contactForm.reset();
    });
  }

  // --- Accessibility: Project Card Keyboard Activation ---
  projectsGrid.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const link = card.closest('.project-card-link');
        if (link) link.click();
      }
    });
  });

  // --- Responsive Navigation on Resize ---
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      primaryNav.classList.add('show');
    } else if (navToggle.getAttribute('aria-expanded') !== 'true') {
      primaryNav.classList.remove('show');
    }
  });

  // --- Accessibility: Keyboard Navigation for Nav Links ---
  navLinks.forEach(a => {
    a.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        a.click();
      }
    });
  });
});
// --- Theme Toggle (Smooth Dark/Light) ---
const storedTheme = localStorage.getItem('theme');

const applyTheme = (theme, smooth = true) => {
  if (smooth) {
    document.documentElement.classList.add('theme-transition');
    setTimeout(() => {
      document.documentElement.classList.remove('theme-transition');
    }, 400); // duration matches CSS transition
  }

  if (theme === 'light') {
    root.classList.add('light');
    themeToggle.setAttribute('aria-pressed', 'true');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    root.classList.remove('light');
    themeToggle.setAttribute('aria-pressed', 'false');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
  }
};

if (storedTheme) {
  applyTheme(storedTheme, false); // no transition on first load
} else {
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(prefersLight ? 'light' : 'dark', false);
}

themeToggle?.addEventListener('click', () => {
  const isLight = root.classList.contains('light');
  const nextTheme = isLight ? 'dark' : 'light';
  applyTheme(nextTheme);
  localStorage.setItem('theme', nextTheme);
});
// =============================
// Interactive Map (Leaflet.js)
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const mapContainer = document.getElementById("mapContainer");
  if (!mapContainer) return;

  // Coordinates
  const myLocation = [13.7173, 120.8754];

  // Create the map
  const map = L.map("mapContainer", {
    center: myLocation,
    zoom: 14,
    scrollWheelZoom: false,
  });

  // Dark/Light tile styles (auto-switch)
  const isLight = document.documentElement.classList.contains("light");

  const darkTiles = L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    { attribution: '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>' }
  );

  const lightTiles = L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    { attribution: '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>' }
  );

  const currentTiles = isLight ? lightTiles : darkTiles;
  currentTiles.addTo(map);

  // Marker with popup
  const marker = L.marker(myLocation).addTo(map);
  marker.bindPopup("<b>Carl Niño Lloyd B. Magtibay</b><br>P. Balibaguhan, Mabini Batangas").openPopup();

  // Auto-update tiles on theme toggle
  const themeToggle = document.getElementById("themeToggle");
  themeToggle?.addEventListener("click", () => {
    const nowLight = document.documentElement.classList.contains("light");
    if (nowLight) {
      map.removeLayer(darkTiles);
      map.addLayer(lightTiles);
    } else {
      map.removeLayer(lightTiles);
      map.addLayer(darkTiles);
    }
  });
});
// --- Initialize Leaflet Map ---
document.addEventListener("DOMContentLoaded", () => {
  const mapEl = document.getElementById("mapContainer");
  if (!mapEl) return;

  // Coordinates of P. Balibaguhan, Mabini, Batangas
  const coords = [13.7333, 120.8667];

  const map = L.map("mapContainer").setView(coords, 14);

  // Add OpenStreetMap tiles
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);

  // Add a marker with popup
  L.marker(coords)
    .addTo(map)
    .bindPopup(
      "<b>Carl Niño Lloyd B. Magtibay</b><br>P. Balibaguhan, Mabini, Batangas"
    )
    .openPopup();
});
// --- Initialize Leaflet Map ---
document.addEventListener("DOMContentLoaded", () => {
  const mapEl = document.getElementById("mapContainer");
  if (!mapEl) return;

  // Coordinates of P. Balibaguhan, Mabini, Batangas
  const coords = [13.7173, 120.8754];

  const map = L.map("mapContainer").setView(coords, 14);

  // Add OpenStreetMap tiles
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);

  // Add marker with popup
  L.marker(coords)
    .addTo(map)
    .bindPopup("<b>Carl Niño Lloyd B. Magtibay</b><br>P. Balibaguhan, Mabini, Batangas")
    .openPopup();
});
