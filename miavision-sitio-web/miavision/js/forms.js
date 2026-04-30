/* ============================================================
   MIA VISIÓN — forms.js
   Validación y envío de formularios (contacto, cita)
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ── Formulario de contacto ─────────────────────────────────
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const nombre  = contactForm.querySelector('[name="nombre"]').value.trim();
      const email   = contactForm.querySelector('[name="email"]').value.trim();
      const mensaje = contactForm.querySelector('[name="mensaje"]').value.trim();

      if (!nombre || !email || !mensaje) {
        showFormMessage(contactForm, 'Por favor completa todos los campos requeridos.', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showFormMessage(contactForm, 'Por favor introduce un email válido.', 'error');
        return;
      }

      // Aquí conectarás con tu backend / Formspree / EmailJS
      // Por ahora simulamos éxito:
      showFormMessage(contactForm, '¡Mensaje enviado! Te contactaremos pronto.', 'success');
      contactForm.reset();
    });
  }

  // ── Formulario de cita ─────────────────────────────────────
  const citaForm = document.getElementById('cita-form');
  if (citaForm) {
    citaForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const nombre    = citaForm.querySelector('[name="nombre"]').value.trim();
      const email     = citaForm.querySelector('[name="email"]').value.trim();
      const servicio  = citaForm.querySelector('[name="servicio"]').value;
      const fecha     = citaForm.querySelector('[name="fecha"]').value;

      if (!nombre || !email || !servicio || !fecha) {
        showFormMessage(citaForm, 'Por favor completa todos los campos requeridos.', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showFormMessage(citaForm, 'Por favor introduce un email válido.', 'error');
        return;
      }

      // Conectar con tu sistema de citas / calendario / WhatsApp Business API
      showFormMessage(citaForm, '¡Cita solicitada! Te confirmaremos por email o teléfono.', 'success');
      citaForm.reset();
    });
  }

  // ── Helpers ───────────────────────────────────────────────
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showFormMessage(form, text, type) {
    // Eliminar mensaje previo
    const prev = form.querySelector('.form-message');
    if (prev) prev.remove();

    const msg = document.createElement('p');
    msg.className = 'form-message';
    msg.textContent = text;
    msg.style.cssText = [
      'padding: 12px 16px',
      'border-radius: 8px',
      'font-size: .84rem',
      'margin-top: 8px',
      type === 'success'
        ? 'background: #e6f4ed; color: #1a6b3a; border: 1px solid #b8dfc8;'
        : 'background: #fdecea; color: #9b2020; border: 1px solid #f5c2c0;'
    ].join(';');

    form.appendChild(msg);

    if (type === 'success') {
      setTimeout(function () { msg.remove(); }, 6000);
    }
  }

  // ── Fecha mínima para cita (hoy + 1 día) ──────────────────
  const fechaInput = document.querySelector('[name="fecha"]');
  if (fechaInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    fechaInput.min = tomorrow.toISOString().split('T')[0];
  }

});
