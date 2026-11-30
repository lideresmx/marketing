// Interacciones, navegación móvil y validación del formulario.
const WHATSAPP_NUMBER = "5210000000000"; // REEMPLAZAR por el número real: código de país + número, sin + ni espacios.

document.addEventListener("DOMContentLoaded", () => {
  // Lucide convierte los atributos data-lucide en iconos SVG accesibles.
  if (window.lucide) window.lucide.createIcons();

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#main-nav");

  menuButton?.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    menuButton.innerHTML = isOpen
      ? '<i data-lucide="x" aria-hidden="true"></i>'
      : '<i data-lucide="menu" aria-hidden="true"></i>';
    if (window.lucide) window.lucide.createIcons();
  });

  // Al elegir un enlace del menú móvil, se cierra el desplegable.
  navigation?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menú");
      menuButton.innerHTML = '<i data-lucide="menu" aria-hidden="true"></i>';
      if (window.lucide) window.lucide.createIcons();
    });
  });

  const form = document.querySelector("#contact-form");
  const message = document.querySelector("#message");
  const charCount = document.querySelector("#char-count");
  const status = document.querySelector("#form-status");

  // Los botones de paquete precargan el servicio en el formulario.
  document.querySelectorAll(".choose-package").forEach(button => {
    button.addEventListener("click", () => {
      const service = document.querySelector("#service");
      service.value = button.dataset.package || "";
    });
  });

  message?.addEventListener("input", () => {
    charCount.textContent = `${message.value.length}/600`;
  });

  const setError = (field, messageText) => {
    const input = document.getElementById(field);
    const error = document.getElementById(`${field}-error`);
    if (input) input.setAttribute("aria-invalid", messageText ? "true" : "false");
    if (error) error.textContent = messageText;
  };

  const normalizePhone = value => value.replace(/[^\d+]/g, "");
  const validate = () => {
    let valid = true;
    const name = document.querySelector("#name").value.trim();
    const phone = normalizePhone(document.querySelector("#phone").value);
    const service = document.querySelector("#service").value;
    const detail = message.value.trim();
    const consent = document.querySelector("#consent").checked;
    const digits = phone.replace(/\D/g, "");

    const errors = {
      name: name.length < 3 ? "Escribe tu nombre (mínimo 3 caracteres)." : "",
      phone: digits.length < 10 || digits.length > 15 ? "Ingresa un teléfono válido de 10 a 15 dígitos." : "",
      service: !service ? "Selecciona el servicio que te interesa." : "",
      message: detail.length < 15 ? "Describe tu proyecto con al menos 15 caracteres." : "",
      consent: !consent ? "Necesitamos tu autorización para dar seguimiento." : ""
    };

    Object.entries(errors).forEach(([field, error]) => {
      setError(field, error);
      if (error) valid = false;
    });
    return valid;
  };

  form?.addEventListener("submit", event => {
    event.preventDefault();
    status.textContent = "";
    if (!validate()) {
      status.textContent = "Revisa los campos marcados antes de continuar.";
      document.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    if (WHATSAPP_NUMBER === "529511729304") {
      status.textContent = "Antes de usar el formulario, configura el número real de WhatsApp en script.js.";
      return;
    }

    const data = new FormData(form);
    const content = [
      "Hola, quiero solicitar información sobre sus servicios de marketing digital.",
      "",
      `Nombre: ${data.get("name").trim()}`,
      `Teléfono: ${data.get("phone").trim()}`,
      `Negocio: ${data.get("business").trim() || "No especificado"}`,
      `Servicio: ${data.get("service")}`,
      `Presupuesto: ${data.get("budget") || "Por definir"}`,
      `Proyecto: ${data.get("message").trim()}`
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(content)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    status.textContent = "Se preparó tu mensaje. Revisa WhatsApp y confirma el envío.";
  });
});
