document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
      });
    });
  }

  const instagramLinks = document.querySelectorAll("[data-instagram]");
  instagramLinks.forEach((el) => {
    const handle = el.getAttribute("data-instagram") || "vetorengenharia.eletrica";
    el.setAttribute("href", "https://www.instagram.com/" + handle + "/");
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  const whatsappLinks = document.querySelectorAll("[data-phone]");
  whatsappLinks.forEach((el) => {
    const phone = el.getAttribute("data-phone") || "5554999163244";
    el.setAttribute("href", "https://wa.me/" + phone);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  const form = document.getElementById("form-orcamento");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nome = document.getElementById("nome")?.value.trim() || "";
      const municipio = document.getElementById("municipio")?.value.trim() || "";
      const servico = document.getElementById("servico")?.value.trim() || "";
      const detalhes = document.getElementById("detalhes")?.value.trim() || "";

      const linhas = [
        "Olá, Vetor Engenharia! Gostaria de solicitar um orçamento.",
        nome ? `Nome: ${nome}` : "",
        municipio ? `Município: ${municipio}` : "",
        servico ? `Serviço: ${servico}` : "",
        detalhes ? `Detalhes: ${detalhes}` : ""
      ].filter(Boolean);

      const mensagem = encodeURIComponent(linhas.join("\n"));
      const telefone = "5554999163244";
      const whatsappUrl = `https://wa.me/${telefone}?text=${mensagem}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }
});
