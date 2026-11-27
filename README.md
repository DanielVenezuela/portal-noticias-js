# NoticiasHub — Portal de Noticias Interactivo

Aplicación web de lectura y búsqueda de noticias desarrollada con **HTML5, CSS3 y JavaScript Vanilla** (sin librerías externas), diseñada para demostrar maquetación adaptable (*responsive*) y manipulación dinámica del DOM.

## 🔗 Demo en vivo
👉 **[Ver proyecto funcionando aquí](https://TU-USUARIO.github.io/portal-noticias-js/)**

---

## ✨ Funcionalidades principales
- **Filtrado por categorías:** Selección dinámica de artículos por temática (*Todas*, *Tecnología*, *Sociedad*, *Educación*).
- **Buscador en tiempo real:** Filtra noticias al instante según palabras clave en el título o resumen.
- **Vista de lectura modal:** Apertura de artículos completos mediante el elemento nativo `<dialog>` de HTML5.
- **Diseño Responsive:** Maquetación fluida con **CSS Grid** y **Flexbox** adaptada a dispositivos móviles, tablets y escritorio.

## 🛠️ Tecnologías utilizadas
- **HTML5** (estructura semántica y elemento `<dialog>`)
- **CSS3** (variables CSS, Grid, Flexbox y diseño adaptable)
- **JavaScript (ES6+)** (renderizado dinámico, eventos `input`/`click` y métodos de arrays `.filter()`, `.map()`, `.find()`)

## 📁 Estructura del proyecto
```text
portal-noticias-js/
├── index.html      # Estructura principal y contenedor del modal
├── styles.css      # Estilos visuales y diseño adaptable
├── script.js       # Datos de noticias y lógica de filtrado/búsqueda
└── README.md       # Documentación del proyecto
