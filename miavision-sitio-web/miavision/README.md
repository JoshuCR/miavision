# MIA VISIÓN — Sitio Web
## Estructura del proyecto

```
miavision/
│
├── index.html          ← Página de inicio (home)
├── servicios.html      ← Página de servicios detallados
├── catalogo.html       ← Catálogo de productos con filtros
├── nosotros.html       ← Historia y valores de la empresa
├── contacto.html       ← Formulario de contacto + mapa
├── cita.html           ← Formulario de agendamiento de cita
│
├── css/
│   ├── variables.css   ← Tokens de diseño (colores, fuentes, etc.)
│   ├── base.css        ← Reset, elementos base, botones, animaciones
│   ├── layout.css      ← Navbar, footer, trust bar
│   ├── home.css        ← Estilos exclusivos de la home
│   └── pages.css       ← Estilos de páginas interiores
│
├── js/
│   ├── main.js         ← Nav scroll, hamburger, scroll reveal
│   └── forms.js        ← Validación de formularios
│
├── img/                ← Carpeta para imágenes (vacía, por rellenar)
│   └── .gitkeep
│
└── pages/
    ├── _nav.html       ← Fragmento nav (referencia, no es una página)
    └── _footer.html    ← Fragmento footer (referencia)
```

---

## Cómo desplegar

### Opción 1 — Netlify (RECOMENDADA · gratuita)
1. Ve a https://netlify.com y crea una cuenta
2. Arrastra la carpeta `miavision/` al panel de Netlify
3. En segundos tienes una URL pública tipo `miavision.netlify.app`
4. Para dominio propio (`miavision.com.ec`): en Netlify → Domain Settings → Add domain

### Opción 2 — GitHub Pages (gratuita)
1. Crea un repositorio en GitHub: `miavision`
2. Sube todos los archivos
3. En el repo → Settings → Pages → Branch: main → Save
4. URL: `tu-usuario.github.io/miavision`

### Opción 3 — Vercel (gratuita, muy rápida)
1. Ve a https://vercel.com
2. Importa desde GitHub o arrastra la carpeta
3. Deploy automático en cada push

### Opción 4 — Hosting ecuatoriano con cPanel
1. Conéctate por FTP (usa FileZilla)
2. Sube todos los archivos a la carpeta `public_html/`
3. El `index.html` se carga automáticamente

---

## Personalización obligatoria antes de publicar

### 1. Datos de contacto
Busca y reemplaza en todos los archivos HTML:
- `+593 99 XXX XXXX` → tu número real
- `info@miavision.com.ec` → tu email real
- `Ecuador — Dirección completa aquí` → dirección real

### 2. Google Maps
En `contacto.html`, reemplaza el bloque `.map-placeholder` con el iframe de Google Maps:
```html
<iframe
  src="https://maps.google.com/maps?q=TU+DIRECCIÓN&output=embed"
  width="100%" height="380" style="border:0;border-radius:40px"
  allowfullscreen loading="lazy">
</iframe>
```

### 3. Formularios (conexión backend)
En `js/forms.js` hay comentarios indicando dónde conectar. Opciones:
- **Formspree** (gratis hasta 50 envíos/mes): https://formspree.io
- **EmailJS** (gratis hasta 200 envíos/mes): https://emailjs.com
- **Web3Forms** (100% gratis): https://web3forms.com

### 4. Imágenes
Añade fotos reales en la carpeta `img/`:
- `og-home.jpg` (1200×630) — imagen para redes sociales
- Fotos de la óptica, equipo y productos

### 5. SEO
En cada `<head>` actualiza:
- `<meta name="description">` con texto real
- `<link rel="canonical">` con tu dominio real
- `<meta property="og:url">` con tu dominio real

---

## Dominio recomendado
`miavision.com.ec` — disponible en NIC Ecuador: https://www.nic.ec
Precio aprox.: $15-20/año

## Hosting recomendado
Para Ecuador: Netlify (gratis) es suficiente para este sitio estático.
Si necesitas formularios con backend: Hostinger (~$3/mes) o Ferozo (~$4/mes).
