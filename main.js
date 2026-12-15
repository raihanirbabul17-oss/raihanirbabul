// Bagian HTML dimuat langsung dari folder utama.
const parts = [
  ["site-header", "header.html"], ["section-home", "home.html"],
  ["section-about", "about.html"], ["section-skills", "skills.html"],
  ["section-education", "education.html"], ["section-experience", "experience.html"],
  ["section-projects", "projects.html"], ["section-certificates", "certificates.html"],
  ["section-contact", "contact.html"], ["site-footer", "footer.html"]
];

async function loadParts() {
  try {
    await Promise.all(parts.map(async ([id, file]) => {
      const response = await fetch(file);
      if (!response.ok) throw new Error(file);
      document.getElementById(id).innerHTML = await response.text();
    }));
    setupWebsite();
  } catch (error) {
    document.querySelector("main").innerHTML =
      '<p class="load-error">Bagian website tidak berhasil dimuat. Jalankan dengan VS Code Live Server atau buka melalui GitHub Pages. Jangan membuka index.html secara langsung.</p>';
  }
}

function setupWebsite() {
  const menu = document.getElementById("navMenu");
  document.getElementById("menuButton").addEventListener("click", () => menu.classList.toggle("open"));
  menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => menu.classList.remove("open")));

  const themeButton = document.getElementById("themeButton");
  if (localStorage.getItem("portfolioTheme") === "light") document.body.classList.add("light");
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("light");
    localStorage.setItem("portfolioTheme", document.body.classList.contains("light") ? "light" : "dark");
  });

  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("show"); observer.unobserve(entry.target); }
  }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(item => observer.observe(item));

  const roles = ["Rekayasa Perangkat Lunak", "Web Development", "Teknologi & Kreativitas"];
  let roleIndex = 0;
  setInterval(() => {
    const target = document.getElementById("changingRole");
    if (!target) return;
    target.classList.add("fade");
    setTimeout(() => { roleIndex = (roleIndex + 1) % roles.length; target.textContent = roles[roleIndex]; target.classList.remove("fade"); }, 250);
  }, 2600);

  document.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => {
    document.querySelector(".filters .active")?.classList.remove("active");
    button.classList.add("active");
    document.querySelectorAll(".project-card").forEach(card => {
      card.hidden = button.dataset.filter !== "all" && card.dataset.category !== button.dataset.filter;
    });
  }));

  const modal = document.getElementById("projectModal");
  document.querySelectorAll(".detail-button").forEach(button => button.addEventListener("click", () => {
    document.getElementById("modalTitle").textContent = button.dataset.title;
    document.getElementById("modalInfo").textContent = button.dataset.info;
    modal.classList.add("open");
  }));
  document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => modal.classList.remove("open")));
  document.addEventListener("keydown", event => { if (event.key === "Escape") modal.classList.remove("open"); });

  document.getElementById("contactForm").addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("senderMessage").value.trim();
    const subject = encodeURIComponent("Pesan portfolio dari " + name);
    const body = encodeURIComponent("Nama: " + name + "\nEmail: " + email + "\n\nPesan:\n" + message);
    location.href = "mailto:emailkamu@example.com?subject=" + subject + "&body=" + body;
  });

  const topButton = document.getElementById("backTop");
  window.addEventListener("scroll", () => topButton.classList.toggle("visible", window.scrollY > 450));
  topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.getElementById("year").textContent = new Date().getFullYear();
}
loadParts();
