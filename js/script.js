
// FANEX CARGO & DELIVERY

// Highlight the navigation link for the current section
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});
// FANEX SHIPPING QUOTE FORM



quoteForm.addEventListener("submit", function (event) {
  event.preventconst quoteForm = document.getElementById("quote-form");Default();

  const name = document.getElementById("customer-name").value;
  const email = document.getElementById("customer-email").value;
  const shipment = document.getElementById("shipment-type").value;
  const pickup = document.getElementById("pickup-location").value;
  const destination = document.getElementById("delivery-location").value;
  const message = document.getElementById("customer-message").value;

  const whatsappMessage = `
const quoteForm = document.getElementById("quote-form");

quoteForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("customer-name").value;
  const email = document.getElementById("customer-email").value;
  const shipment = document.getElementById("shipment-type").value;
  const pickup = document.getElementById("pickup-location").value;
  const destination = document.getElementById("delivery-location").value;
  const message = document.getElementById("customer-message").value;

  const whatsappMessage = `
Hello FANEX Cargo & Delivery,

I would like to request a shipping quote.

Full Name: ${name}
Email: ${email}
Shipment Type: ${shipment}
Pickup Location: ${pickup}
Delivery Destination: ${destination}

Additional Information:
${message}
  `;

  const whatsappURL =
    `https://wa.me/2348033833767?text=${encodeURIComponent(whatsappMessage)}`;

  document.getElementById("form-status").textContent =
    "Your enquiry is ready! Complete sending it through WhatsApp.";

  window.open(whatsappURL, "_blank");
});
  // MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("show");

  const isOpen = navLinks.classList.contains("show");

  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );
});

// Close menu after clicking a navigation link

navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("show");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});