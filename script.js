/* ===============================
   Smooth navigation scroll
================================ */
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ===============================
   WhatsApp button
================================ */
function openWhatsApp() {
  const phone = "917204925853";
  const message = "Hello Pradeep Adventures, I would like to enquire about booking.";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

/* ===============================
   Booking form → WhatsApp
================================ */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("enquiryForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const phone = document.getElementById("phone").value;
      const checkin = document.getElementById("checkin").value;
      const checkout = document.getElementById("checkout").value;
      const people = document.getElementById("people").value;

      const message =
        `Hello Pradeep Adventures,%0A` +
        `Name: ${name}%0A` +
        `Phone: ${phone}%0A` +
        `Check-in: ${checkin}%0A` +
        `Check-out: ${checkout}%0A` +
        `People: ${people}`;

      const whatsappURL = `https://wa.me/917204925853?text=${message}`;
      window.open(whatsappURL, "_blank");
    });
  }
});

/* ===============================
   Scroll Reveal Animation
================================ */
document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".reveal");

  function revealOnScroll() {
    const windowHeight = window.innerHeight;

    reveals.forEach((el, index) => {
      const elementTop = el.getBoundingClientRect().top;

      if (elementTop < windowHeight - 80) {
        setTimeout(() => {
          el.classList.add("active");
        }, index * 120); // stagger effect
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // show visible elements on load
});
