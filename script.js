document.addEventListener("DOMContentLoaded", () => {
  const instaHost = ["www", "instagram", "com"].join(".");
  const instaUrl = ["https://", instaHost, "/vetor.eletrica.automacao"].join("");
  const waHost = ["wa", "me"].join(".");
  const waUrl = ["https://", waHost, "/5554999163244"].join("");

  [
    "hero-instagram-link",
    "gallery-instagram-link",
    "contact-instagram-link",
    "footer-instagram-link"
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = instaUrl;
  });

  ["contact-whatsapp-link", "footer-whatsapp-link"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = waUrl;
  });

  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nome = document.getElementById("nome")?.value.trim() || "";
      const municipio = document.getElementById("municipio")?.value.trim() || "";
      const servico = document.getElementById("servico")?.value.trim() || "";
      const mensagem = document.getElementById("mensagem")?.value.trim() || "";

      const texto = [
        "Olá! Gostaria de solicitar um orçamento com a Vetor Engenharia Elétrica e Automação.",
        "",
        "Nome: " + nome,
        "Município: " + municipio,
        "Serviço: " + servico,
        "Detalhes: " + mensagem
      ].join("\n");

      window.open(waUrl + "?text=" + encodeURIComponent(texto), "_blank", "noopener,noreferrer");
    });
  }
});
