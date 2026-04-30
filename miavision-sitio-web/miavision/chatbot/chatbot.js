/* ============================================================
   MIA VISIÓN — chatbot/chatbot.js
   Chatbot flotante sin IA externa, sin costes.
   
   USO EN CUALQUIER PÁGINA:
   <link rel="stylesheet" href="chatbot/chatbot.css">
   <script src="chatbot/chatbot.js"></script>
   ============================================================ */

(function () {
  'use strict';

  // ── CONFIGURACIÓN ─────────────────────────────────────────
  // Cambia estos valores antes de publicar
  const CONFIG = {
    whatsapp: '593962937107',           // ← número real sin + ni espacios
    asistente: 'Valeria',               // ← nombre del asistente
    horario:   'Lun–Vie 9:00–18:00 · Sáb 9:00–14:00',
    delay:     460,                     // ms de "typing" antes de responder
    autoOpenMs: 9000,                   // ms para mostrar burbuja animada (0 = nunca)
    storageKey: 'mv_lead',             // clave localStorage para guardar lead
  };

  // ── BASE DE CONOCIMIENTO ──────────────────────────────────
  const KB = [
    {
      keys: ['hola','buenas','buenos','buen dia','buenas tardes','buenas noches','hey','hi','hello'],
      reply: () => `¡Hola! 👋 Soy *${CONFIG.asistente}*, asistente de **Mia Visión**.\n\n¿En qué puedo ayudarte hoy?`,
      quick: ['🔬 Servicios y precios','📅 Agendar una cita','👓 Monturas y gafas','📍 Horarios'],
    },
    {
      keys: ['examen','revision','vista','graduacion','miopia','astigmatismo','hipermetropia','ojo','ocular'],
      reply: () => `🔬 *Examen Visual Completo*\n\nEvaluación completa con equipos de última generación.\n\n✅ Refracción + presión ocular\n✅ Fondo de ojo\n💰 Desde *$25*\n⏱️ 30–45 minutos\n\n¿Quieres agendar?`,
      quick: ['📅 Sí, quiero agendar','💰 Ver todos los precios','← Volver'],
    },
    {
      keys: ['lente de contacto','lentes de contacto','contacto','blandos','mensuales','diarios','torico'],
      reply: () => `👁️ *Lentes de Contacto*\n\nAdaptación profesional para garantizar comodidad y salud ocular.\n\n• Diarios, quincenales y mensuales\n• Tóricos para astigmatismo\n• Multifocales para presbicia\n💰 Desde *$28/caja*`,
      quick: ['📅 Quiero una cita','💰 Ver precios','← Volver'],
    },
    {
      keys: ['montura','monturas','gafas','anteojos','armazon','lentes','ray-ban','oakley','persol','marca'],
      reply: () => `👓 *Monturas & Gafas*\n\nMás de **300 modelos** en stock:\n\n• Ray-Ban, Oakley, Persol, Carrera y más\n• Para todos los estilos\n💰 Desde *$90* con lentes incluidos`,
      quick: ['📅 Quiero asesoría','💰 Ver precios','← Volver'],
    },
    {
      keys: ['sol','solar','solares','uv','polarizado','playa','deporte'],
      reply: () => `🕶️ *Gafas de Sol*\n\nProtección UV400 con o sin graduación.\n\n✅ Polarizadas y fotocromáticas\n✅ Para deporte y uso diario\n💰 Desde *$60*`,
      quick: ['📅 Quiero asesoría','💰 Ver precios','← Volver'],
    },
    {
      keys: ['precio','costo','valor','cuanto cuesta','tarifa','barato','economico','presupuesto'],
      reply: () => `💰 *Precios orientativos*\n\n🔬 Examen visual — desde $25\n👓 Monturas + lentes — desde $90\n👁️ Lentes de contacto — desde $28\n🕶️ Gafas de sol — desde $60\n\nTodos incluyen asesoría personalizada.`,
      quick: ['📅 Agendar cita','🔬 Examen visual','👓 Monturas'],
    },
    {
      keys: ['cita','turno','reserva','reservar','agendar','agenda','hora','cuando puedo ir'],
      reply: () => `📅 *Agendar tu cita*\n\nEs rápido y sencillo por WhatsApp. Te confirmamos en minutos.\n\n🕐 ${CONFIG.horario}`,
      quick: ['📱 Ir a WhatsApp ahora','✉️ Dejar mis datos','← Volver'],
      action: 'whatsapp',
    },
    {
      keys: ['horario','abren','cuando abren','cuándo abren','abierto','cierran'],
      reply: () => `🕐 *Horario de atención*\n\n• **Lun – Vie:** 9:00 – 18:00\n• **Sábados:** 9:00 – 14:00\n• **Domingos:** Cerrado`,
      quick: ['📅 Agendar cita','📍 Dirección','← Volver'],
    },
    {
      keys: ['direccion','donde','ubicacion','local','tienda','sucursal','mapa'],
      reply: () => `📍 *Ubicación*\n\nEstamos en Ecuador. Para la dirección exacta escríbenos por WhatsApp o visita nuestra página de contacto.`,
      quick: ['📱 Escribir por WhatsApp','← Volver'],
      action: 'whatsapp',
    },
    {
      keys: ['whatsapp','wsp','wasap','contactar','llamar','telefono','hablar'],
      reply: () => `📱 *Contáctanos*\n\nEscríbenos ahora mismo y te respondemos de inmediato.\n\n**WhatsApp:** +${CONFIG.whatsapp}`,
      quick: ['📱 Abrir WhatsApp'],
      action: 'whatsapp',
    },
    {
      keys: ['gracias','muchas gracias','perfecto','genial','excelente','ok','listo','chao','adios'],
      reply: () => `¡De nada! 😊 Fue un placer ayudarte.\n\nCualquier otra duda, aquí estaré. ¡Hasta pronto! 👋`,
      quick: [],
    },
    {
      keys: ['eres bot','eres robot','eres humano','ia','inteligencia artificial','quien eres'],
      reply: () => `Soy *${CONFIG.asistente}*, asistente virtual de **Mia Visión** 🤖✨\n\nEstoy aquí para responderte rápido. ¿Prefieres hablar con una persona?`,
      quick: ['📱 Hablar con alguien','← Volver'],
      action: 'whatsapp',
    },
  ];

  const FALLBACKS = [
    `No estoy segura de entender 🤔\n\n¿Te puedo ayudar con alguna de estas opciones?`,
    `Hmm, déjame intentarlo de otra forma 😊\n\n¿Qué necesitas?`,
    `Mejor te pongo en contacto con nuestro equipo directamente 👇`,
  ];
  const FALLBACK_QUICK = ['🔬 Servicios','💰 Precios','📅 Agendar cita','📱 WhatsApp'];

  // ── ESTADO ────────────────────────────────────────────────
  let isOpen       = false;
  let fallbackIdx  = 0;
  let captureStep  = null; // null | 'name' | 'email'
  let lead         = { name: '', email: '' };

  // ── INICIALIZAR DOM ───────────────────────────────────────
  function init() {
    // Cargar CSS
    const link = document.createElement('link');
    link.rel  = 'stylesheet';
    link.href = resolveBase() + 'chatbot/chatbot.css';
    document.head.appendChild(link);

    // Construir HTML
    const bubble = document.createElement('button');
    bubble.id = 'mv-bubble';
    bubble.setAttribute('aria-label', 'Abrir chat de asistencia');
    bubble.innerHTML = `
      <svg class="ic-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
      <svg class="ic-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      <span id="mv-badge" aria-hidden="true">1</span>`;
    document.body.appendChild(bubble);

    const win = document.createElement('div');
    win.id = 'mv-window';
    win.setAttribute('role', 'dialog');
    win.setAttribute('aria-label', 'Chat de asistencia Mia Visión');
    win.innerHTML = `
      <div class="mv-head">
        <div class="mv-head-avatar">
          <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="4" y="14" width="16" height="16" rx="8"/>
            <rect x="24" y="14" width="16" height="16" rx="8"/>
            <line x1="20" y1="22" x2="24" y2="22"/>
          </svg>
        </div>
        <div class="mv-head-info">
          <div class="mv-head-name">${CONFIG.asistente} · Mia Visión</div>
          <div class="mv-head-status"><span class="mv-online-dot"></span>En línea ahora</div>
        </div>
      </div>
      <div class="mv-msgs" id="mv-msgs"></div>
      <div class="mv-quick-wrap" id="mv-quick"></div>
      <div class="mv-input-row">
        <input id="mv-input" class="mv-input" type="text" placeholder="Escribe tu pregunta..." autocomplete="off" maxlength="200" aria-label="Mensaje">
        <button id="mv-send" class="mv-send-btn" aria-label="Enviar">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
        </button>
      </div>
      <div class="mv-powered">Mia Visión · Asistente Virtual</div>`;
    document.body.appendChild(win);

    // Eventos
    bubble.addEventListener('click', toggleChat);
    document.getElementById('mv-send').addEventListener('click', sendFromInput);
    document.getElementById('mv-input').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') sendFromInput();
    });

    // Auto-abrir burbuja pulsante después de X ms
    if (CONFIG.autoOpenMs > 0) {
      setTimeout(function () {
        if (!isOpen) {
          document.getElementById('mv-badge').style.display = 'flex';
        }
      }, CONFIG.autoOpenMs);
    }
  }

  // Resuelve la ruta base del script para cargar chatbot.css correctamente
  function resolveBase() {
    const scripts = document.querySelectorAll('script[src]');
    for (let i = 0; i < scripts.length; i++) {
      if (scripts[i].src.includes('chatbot.js')) {
        return scripts[i].src.replace('chatbot/chatbot.js', '');
      }
    }
    return '';
  }

  // ── TOGGLE ────────────────────────────────────────────────
  function toggleChat() {
    isOpen = !isOpen;
    const bubble = document.getElementById('mv-bubble');
    const win    = document.getElementById('mv-window');

    bubble.classList.toggle('open', isOpen);
    win.classList.toggle('open', isOpen);
    document.getElementById('mv-badge').style.display = 'none';

    if (isOpen && document.getElementById('mv-msgs').children.length === 0) {
      greet();
    }
    if (isOpen) {
      setTimeout(function () { document.getElementById('mv-input').focus(); }, 320);
    }
  }

  // ── SALUDO INICIAL ────────────────────────────────────────
  function greet() {
    const hour = new Date().getHours();
    const saludo = hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches';
    botSay(`${saludo} 👋 Soy *${CONFIG.asistente}*, asistente de **Mia Visión**.\n\n¿En qué puedo ayudarte hoy?`,
      ['🔬 Servicios y precios', '📅 Agendar una cita', '👓 Monturas y gafas', '📍 Horarios y contacto']);
  }

  // ── ENVIAR MENSAJE ────────────────────────────────────────
  function sendFromInput() {
    const input = document.getElementById('mv-input');
    const text  = input.value.trim();
    if (!text) return;
    input.value = '';
    handleUser(text);
  }

  function handleUser(text) {
    clearQuick();
    addMsg(text, 'user');

    // Flujo captura de datos
    if (captureStep === 'name') {
      lead.name = text;
      captureStep = 'email';
      botSay(`Gracias, *${text}* 😊\n\nAhora dime tu **email** para enviarte la confirmación:`, []);
      return;
    }
    if (captureStep === 'email') {
      if (!text.includes('@')) {
        botSay('Ese email no parece válido. Inténtalo de nuevo:', []);
        return;
      }
      lead.email = text;
      captureStep = null;
      saveLead();
      botSay(`¡Perfecto! 🎉 Hemos registrado tus datos:\n\n👤 **${lead.name}**\n📧 ${lead.email}\n\nTe contactaremos pronto. También puedes escribirnos por WhatsApp ahora mismo:`,
        ['📱 Ir a WhatsApp'],
        { waMsg: `Hola, soy ${lead.name}. Quiero agendar una cita en Mia Visión` });
      return;
    }

    // ── Acciones especiales de botones del menú ──
    // WhatsApp
    if (['📱 Ir a WhatsApp ahora','📱 Abrir WhatsApp','📱 Hablar con alguien','📱 Escribir por WhatsApp','📱 Ir a WhatsApp'].includes(text)) {
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('Hola, quiero más información sobre Mia Visión')}`, '_blank');
      botSay('¡Listo! Te abrí WhatsApp 📱\n\nCualquier otra pregunta, aquí estoy.', ['← Volver al menú']);
      return;
    }
    // Captura de datos
    if (text === '✉️ Dejar mis datos') {
      captureStep = 'name';
      botSay('Con gusto 😊\n\nPrimero dime tu **nombre completo**:', []);
      return;
    }
    // Volver al menú
    if (text === '← Volver' || text === '← Volver al menú') {
      greet();
      return;
    }
    // Servicios y precios — menú con subentradas
    if (text === '🔬 Servicios y precios' || text === '🔬 Servicios') {
      botSay(`🏥 *Nuestros servicios*\n\n¿Sobre cuál quieres saber más?`,
        ['🔬 Examen visual', '👁️ Lentes de contacto', '👓 Monturas y gafas', '🕶️ Gafas de sol', '💰 Ver precios', '← Volver al menú']);
      return;
    }
    if (text === '🔬 Examen visual') {
      botSay(`🔬 *Examen Visual Completo*\n\nEvaluación completa con equipos de última generación.\n\n✅ Refracción + presión ocular\n✅ Fondo de ojo\n💰 Desde *$25*\n⏱️ 30–45 minutos`,
        ['📅 Quiero agendar', '💰 Ver todos los precios', '← Volver al menú']);
      return;
    }
    if (text === '👁️ Lentes de contacto') {
      botSay(`👁️ *Lentes de Contacto*\n\nAdaptación profesional para tu comodidad y salud ocular.\n\n• Diarios, quincenales y mensuales\n• Tóricos para astigmatismo\n• Multifocales para presbicia\n💰 Desde *$28/caja*`,
        ['📅 Quiero una cita', '← Volver al menú']);
      return;
    }
    if (text === '🕶️ Gafas de sol') {
      botSay(`🕶️ *Gafas de Sol*\n\nProtección UV400 con o sin graduación.\n\n✅ Polarizadas y fotocromáticas\n✅ Para deporte y uso diario\n💰 Desde *$60*`,
        ['📅 Quiero asesoría', '← Volver al menú']);
      return;
    }
    // Agendar cita
    if (['📅 Agendar una cita','📅 Agendar cita','📅 Sí, quiero agendar','📅 Quiero agendar','📅 Quiero una cita','📅 Quiero asesoría'].includes(text)) {
      botSay(`📅 *Agendar tu cita*\n\nPuedes hacerlo por WhatsApp en segundos o dejarnos tus datos.\n\n🕐 ${CONFIG.horario}`,
        ['📱 Ir a WhatsApp ahora', '✉️ Dejar mis datos', '← Volver al menú']);
      return;
    }
    // Monturas
    if (text === '👓 Monturas y gafas') {
      botSay(`👓 *Monturas & Gafas*\n\nMás de **300 modelos** en stock:\n\n• Ray-Ban, Oakley, Persol, Carrera y más\n• Para todos los estilos\n💰 Desde *$90* con lentes incluidos`,
        ['📅 Quiero asesoría', '💰 Ver precios', '← Volver al menú']);
      return;
    }
    // Precios
    if (text === '💰 Ver precios' || text === '💰 Ver todos los precios') {
      botSay(`💰 *Precios orientativos*\n\n🔬 Examen visual — desde $25\n👓 Monturas + lentes — desde $90\n👁️ Lentes de contacto — desde $28\n🕶️ Gafas de sol — desde $60\n\nTodos incluyen asesoría personalizada.`,
        ['📅 Agendar cita', '← Volver al menú']);
      return;
    }
    // Horarios
    if (text === '📍 Horarios y contacto' || text === '📍 Horarios') {
      botSay(`🕐 *Horario de atención*\n\n• **Lun – Vie:** 9:00 – 18:00\n• **Sábados:** 9:00 – 14:00\n• **Domingos:** Cerrado\n\n📞 +${CONFIG.whatsapp}`,
        ['📅 Agendar cita', '📱 Ir a WhatsApp ahora', '← Volver al menú']);
      return;
    }

    // Buscar en KB
    const found = findInKB(text);
    if (found) {
      fallbackIdx = 0;
      const hasWa = found.action === 'whatsapp';
      botSay(found.reply(), found.quick || [],
        hasWa ? { waMsg: 'Hola, quiero más información sobre Mia Visión' } : null);
    } else {
      const msg = FALLBACKS[Math.min(fallbackIdx, FALLBACKS.length - 1)];
      fallbackIdx++;
      const extras = fallbackIdx >= FALLBACKS.length
        ? { waMsg: 'Hola, necesito ayuda en Mia Visión' }
        : null;
      botSay(msg, FALLBACK_QUICK, extras);
    }
  }

  function findInKB(text) {
    const norm = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    for (const entry of KB) {
      for (const k of entry.keys) {
        const nk = k.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        if (norm.includes(nk)) return entry;
      }
    }
    return null;
  }

  // ── RENDERIZADO ───────────────────────────────────────────
  function botSay(text, quick, extras) {
    showTyping();
    setTimeout(function () {
      removeTyping();
      addMsg(text, 'bot', extras);
      setQuick(quick);
    }, CONFIG.delay + Math.random() * 200);
  }

  function addMsg(text, from, extras) {
    const wrap = document.createElement('div');
    wrap.className = 'mv-msg ' + from;

    const html = renderMd(text);

    if (from === 'bot') {
      wrap.innerHTML = `<div class="mv-avatar-sm">MV</div><div class="mv-bubble">${html}</div>`;
      if (extras && extras.waMsg) {
        const btn = document.createElement('a');
        btn.className = 'mv-wa-cta';
        btn.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(extras.waMsg)}`;
        btn.target = '_blank';
        btn.rel = 'noopener';
        btn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.532 5.847L.053 23.447a.75.75 0 0 0 .914.972l5.878-1.54A11.942 11.942 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.925 0-3.72-.525-5.254-1.438l-.376-.223-3.892 1.021 1.001-3.757-.245-.389A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg> Continuar en WhatsApp`;
        wrap.querySelector('.mv-bubble').appendChild(document.createElement('br'));
        wrap.querySelector('.mv-bubble').appendChild(btn);
      }
    } else {
      wrap.innerHTML = `<div class="mv-bubble">${html}</div>`;
    }

    const msgs = document.getElementById('mv-msgs');
    msgs.appendChild(wrap);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function renderMd(t) {
    return t
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>');
  }

  function showTyping() {
    const msgs = document.getElementById('mv-msgs');
    const t = document.createElement('div');
    t.className = 'mv-msg bot'; t.id = 'mv-typing';
    t.innerHTML = `<div class="mv-avatar-sm">MV</div><div class="mv-bubble mv-typing-dots"><span></span><span></span><span></span></div>`;
    msgs.appendChild(t);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function removeTyping() { const t = document.getElementById('mv-typing'); if (t) t.remove(); }

  function setQuick(items) {
    const qc = document.getElementById('mv-quick');
    qc.innerHTML = '';
    if (!items || !items.length) return;
    items.forEach(function (lbl) {
      const btn = document.createElement('button');
      btn.className = 'mv-qbtn';
      btn.textContent = lbl;
      btn.addEventListener('click', function () { clearQuick(); handleUser(lbl); });
      qc.appendChild(btn);
    });
  }
  function clearQuick() { document.getElementById('mv-quick').innerHTML = ''; }

  // ── GUARDAR LEAD ──────────────────────────────────────────
  function saveLead() {
    try {
      const leads = JSON.parse(localStorage.getItem(CONFIG.storageKey) || '[]');
      leads.push({ name: lead.name, email: lead.email, date: new Date().toISOString() });
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(leads));
    } catch (e) { /* localStorage no disponible */ }
  }

  // ── ARRANCAR ──────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
