const WHATSAPP_NUMBER = "254790776575";

const servicesData = {
  government: [
    { icon: "🏛️", title: "eCitizen Account Setup", price: "KES 200" },
    { icon: "🧾", title: "KRA PIN Registration", price: "KES 200" },
    { icon: "📋", title: "KRA Returns Filing", price: "KES 150" },
    { icon: "✅", title: "Tax Compliance Certificate", price: "KES 300" },
    { icon: "🏥", title: "SHA Registration", price: "KES 200" },
    { icon: "✈️", title: "Passport Application", price: "KES 800" },
    { icon: "🔏", title: "Good Conduct Application", price: "KES 300" },
    { icon: "📜", title: "Birth Certificate Application", price: "KES 500" },
    { icon: "🏢", title: "Business Name Registration", price: "KES 1,500" },
    { icon: "🏗️", title: "Company Registration", price: "KES 5,000" },
    { icon: "🎓", title: "HELB Application", price: "KES 300" },
    { icon: "📚", title: "KUCCPS Application", price: "KES 300" },
    { icon: "👩‍🏫", title: "TSC Number Application", price: "KES 500" },
    { icon: "🚗", title: "NTSA TIMS Setup", price: "KES 200" },
    { icon: "🪪", title: "Driving License Renewal", price: "KES 300" },
    { icon: "🔄", title: "Vehicle Transfer", price: "KES 1,000" },
    { icon: "🌍", title: "Immigration Services", price: "KES 1,000" }
  ],
  printing: [
    { icon: "⬛", title: "Black & White Printing", price: "KES 10/page" },
    { icon: "🌈", title: "Color Printing", price: "KES 30/page" },
    { icon: "📄", title: "Photocopy", price: "KES 5/page" },
    { icon: "🔍", title: "Scanning", price: "KES 20/page" },
    { icon: "⌨️", title: "Typing", price: "KES 50/page" },
    { icon: "📎", title: "Spiral Binding", price: "KES 150" },
    { icon: "✨", title: "Laminating", price: "KES 50–100" },
    { icon: "📸", title: "Passport Photos", price: "KES 200" }
  ],
  students: [
    { icon: "📝", title: "Assignment Typing", price: "KES 50/page" },
    { icon: "📐", title: "Assignment Formatting", price: "KES 300" },
    { icon: "📊", title: "PowerPoint Presentation", price: "KES 1,000" },
    { icon: "🔬", title: "Research Assistance", price: "KES 2,000" },
    { icon: "📖", title: "Project Typing", price: "KES 3,000" },
    { icon: "🏢", title: "Internship Applications", price: "KES 200" },
    {
      icon: "🛡️",
      title: "Internship Insurance Cover",
      price: "From Ksh 350",
      desc: "Secure your future during internship & attachment with affordable insurance cover.",
      bullets: [
        "✅ 3 Months – Ksh 350",
        "✅ 6 Months – Ksh 650",
        "✅ 9 Months – Ksh 950",
        "✅ 12 Months – Ksh 1,200"
      ],
      note: "Affordable cover for interns"
    },
    {
      icon: "📊",
      title: "Data Entry & Data Cleaning",
      price: "Contact for quote",
      desc: "Professional data management in Excel & Google Sheets. Accurate, fast, and confidential.",
      bullets: [
        "✅ Data Entry (Excel & Google Sheets)",
        "✅ Data Cleaning & Formatting",
        "✅ Remove Duplicates & Errors",
        "✅ PDF to Excel Conversion",
        "✅ Copy-Paste Tasks"
      ]
    },
    { icon: "🏫", title: "University Applications", price: "KES 500" },
    { icon: "📋", title: "Exam Registration", price: "KES 300" },
    { icon: "🎓", title: "Thesis Formatting", price: "KES 5,000" }
  ],
  jobs: [
    { icon: "📄", title: "Basic CV", price: "KES 300" },
    { icon: "⭐", title: "Professional ATS CV", price: "KES 1,500" },
    { icon: "✉️", title: "Cover Letter", price: "KES 500" },
    { icon: "💼", title: "LinkedIn Optimization", price: "KES 1,000" },
    { icon: "📨", title: "Job Applications", price: "KES 100/app" },
    { icon: "🌐", title: "Remote Job Applications", price: "KES 200/app" },
    { icon: "🗂️", title: "Portfolio Creation", price: "KES 3,000" },
    { icon: "🎤", title: "Interview Preparation", price: "KES 1,500" }
  ],
  design: [
    { icon: "🎨", title: "Logo Design", price: "KES 3,000" },
    { icon: "📰", title: "Flyer Design", price: "KES 1,000" },
    { icon: "🖼️", title: "Poster Design", price: "KES 1,500" },
    { icon: "💳", title: "Business Card Design", price: "KES 1,000" },
    { icon: "🏷️", title: "Banner Design", price: "KES 3,000" },
    { icon: "🕊️", title: "Funeral Program Design", price: "KES 1,500" },
    { icon: "📱", title: "Social Media Posters", price: "KES 500 each" },
    { icon: "▶️", title: "YouTube Thumbnails", price: "KES 500" },
    { icon: "📦", title: "Packaging Design", price: "KES 5,000" },
    { icon: "🏆", title: "Company Profile Design", price: "KES 8,000" }
  ],
  tech: [
    { icon: "🪟", title: "Windows Installation", price: "KES 1,500" },
    { icon: "💿", title: "Software Installation", price: "KES 500" },
    { icon: "🦠", title: "Virus Removal", price: "KES 1,000" },
    { icon: "💻", title: "Laptop Formatting", price: "KES 1,000" },
    { icon: "💾", title: "Data Recovery", price: "KES 3,000" },
    { icon: "📱", title: "Phone Flashing", price: "KES 1,500" },
    { icon: "📧", title: "Email Recovery", price: "KES 1,000" },
    { icon: "☁️", title: "Cloud Backup Setup", price: "KES 1,000" },
    { icon: "🌐", title: "Website Setup", price: "KES 10,000" },
    { icon: "🏗️", title: "Website Design", price: "KES 25,000" }
  ]
};

function renderServices(category) {
  const grid = document.getElementById("servicesGrid");
  const items = servicesData[category] || [];

  grid.innerHTML = items
    .map((item) => {
      const waText = encodeURIComponent(
        `Hello Digital Assistant for Society, I would like to order: ${item.title} (${item.price}).`
      );
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

      const descHtml = item.desc ? `<p class="service-desc">${item.desc}</p>` : "";
      const bulletsHtml = item.bullets
        ? `<ul class="service-bullets">${item.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`
        : "";
      const noteHtml = item.note ? `<div class="service-note">${item.note}</div>` : "";

      return `
        <div class="service-card">
          <div>
            <div class="service-icon">${item.icon}</div>
            <h4>${item.title}</h4>
            <div class="service-price">${item.price}</div>
            ${descHtml}
            ${bulletsHtml}
            ${noteHtml}
          </div>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm btn-full">
            Order on WhatsApp
          </a>
        </div>
      `;
    })
    .join("");
}

// Category tab switching
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderServices(btn.dataset.category);
  });
});

// Footer category quick filter
document.querySelectorAll("[data-filter]").forEach((link) => {
  link.addEventListener("click", () => {
    const cat = link.dataset.filter;
    const targetBtn = document.querySelector(`.tab-btn[data-category="${cat}"]`);
    if (targetBtn) {
      targetBtn.click();
    }
  });
});

// Initial render
renderServices("government");

// Theme Toggle
const themeToggle = document.getElementById("themeToggle");
const htmlEl = document.documentElement;
const savedTheme = localStorage.getItem("das-theme") || "dark";
htmlEl.setAttribute("data-theme", savedTheme);
themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";

themeToggle.addEventListener("click", () => {
  const current = htmlEl.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  htmlEl.setAttribute("data-theme", next);
  localStorage.setItem("das-theme", next);
  themeToggle.textContent = next === "dark" ? "☀️" : "🌙";
});

// Mobile Navigation Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");

mobileMenuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// FAQ Accordion
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach((i) => {
      i.classList.remove("open");
      i.querySelector(".faq-icon").textContent = "+";
    });
    if (!isOpen) {
      item.classList.add("open");
      btn.querySelector(".faq-icon").textContent = "−";
    }
  });
});

// Client Review Submission
const reviewForm = document.getElementById("reviewForm");
const reviewsGrid = document.getElementById("reviewsGrid");

reviewForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("revName").value.trim();
  const service = document.getElementById("revService").value;
  const rating = parseInt(document.getElementById("revRating").value, 10);
  const comment = document.getElementById("revComment").value.trim();

  if (!name || !comment) return;

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const starsStr = "★".repeat(rating) + "☆".repeat(5 - rating);

  const card = document.createElement("div");
  card.className = "review-card";
  card.innerHTML = `
    <div class="stars">${starsStr}</div>
    <p>"${comment}"</p>
    <div class="reviewer">
      <div class="avatar">${initials}</div>
      <div>
        <strong>${name}</strong>
        <span>${service} Client</span>
      </div>
    </div>
  `;

  reviewsGrid.prepend(card);
  reviewForm.reset();
});

// Quick Contact Form -> WhatsApp
const whatsappContactForm = document.getElementById("whatsappContactForm");
whatsappContactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  const phone = document.getElementById("contactPhone").value.trim();
  const service = document.getElementById("contactService").value;
  const message = document.getElementById("contactMessage").value.trim();

  const fullText = `Hello Digital Assistant for Society,%0A%0A*Name:* ${encodeURIComponent(
    name
  )}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Service:* ${encodeURIComponent(
    service
  )}%0A*Message:* ${encodeURIComponent(message)}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${fullText}`, "_blank");
});

// Privacy Policy & Terms Modal
const legalModal = document.getElementById("legalModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

document.getElementById("openPrivacy").addEventListener("click", (e) => {
  e.preventDefault();
  modalTitle.textContent = "Privacy Policy";
  modalBody.innerHTML = `
    <p>Digital Assistant for Society ("BOSETECH AFRICA") values your privacy and treats all client documents and personal credentials with strict confidentiality.</p>
    <p>Information shared via WhatsApp, email, or our website forms is used solely to process your requested service and is permanently deleted from our working systems upon delivery.</p>
  `;
  legalModal.classList.add("open");
});

document.getElementById("openTerms").addEventListener("click", (e) => {
  e.preventDefault();
  modalTitle.textContent = "Terms & Conditions";
  modalBody.innerHTML = `
    <p>All service prices listed are service facilitation fees. Statutory government charges (such as eCitizen, KRA, or NTSA levies) are communicated transparently before processing.</p>
    <p>Clients are responsible for providing accurate personal details and valid supporting documents for all applications.</p>
  `;
  legalModal.classList.add("open");
});

closeModal.addEventListener("click", () => legalModal.classList.remove("open"));
legalModal.addEventListener("click", (e) => {
  if (e.target === legalModal) legalModal.classList.remove("open");
});
