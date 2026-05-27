const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const quoteForm = document.querySelector(".quote-form");
const formStatus = document.querySelector(".form-status");

const whatsappNumber = "8615905342475";
const whatsappMessage = "Hello, I want to get a quotation for your products.";

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (quoteForm && formStatus) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener");
    formStatus.innerHTML = `تم تجهيز طلبك. <a href="${whatsappUrl}" target="_blank" rel="noopener">أرسله الآن عبر WhatsApp</a> للحصول على استجابة أسرع خلال 24 ساعة.`;
    quoteForm.reset();
  });
}
