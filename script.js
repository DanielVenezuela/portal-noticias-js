const noticias = [
    {
        id: 1,
        titulo: "Buenas prácticas de accesibilidad web en proyectos frontend",
        categoria: "Tecnología",
        fecha: "12 Nov 2026",
        resumen: "Contraste adecuado, etiquetas semánticas y navegación por teclado mejoran la experiencia de todos los usuarios.",
        contenido: "Construir interfaces accesibles no solo cumple estándares técnicos: hace que una página sea comprensible y utilizable para más personas, incluyendo quienes usan lectores de pantalla o navegan solo con teclado."
    },
    {
        id: 2,
        titulo: "Corresponsabilidad y nuevos roles en el entorno familiar",
        categoria: "Sociedad",
        fecha: "18 Nov 2026",
        resumen: "El reparto equilibrado de cuidados y tareas domésticas impulsa relaciones más sanas y equitativas.",
        contenido: "La igualdad cotidiana se construye en los hábitos diarios. Asumir responsabilidades de cuidado y gestión del hogar de forma compartida favorece el bienestar familiar y profesional."
    },
    {
        id: 3,
        titulo: "Guía rápida de lenguaje claro e inclusivo en equipos",
        categoria: "Educación",
        fecha: "24 Nov 2026",
        resumen: "Escribir con claridad y evitar fórmulas excluyentes mejora la comunicación interna y externa.",
        contenido: "El lenguaje claro facilita que cualquier persona entienda la información a la primera, mientras que el uso de términos inclusivos evita invisibilizar a distintos grupos en textos y presentaciones."
    }
];

let categoriaActiva = "Todas";
let textoBusqueda = "";

const grid = document.getElementById("news-grid");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("article-modal");
const closeModalBtn = document.getElementById("close-modal");

function renderNoticias() {
    const filtradas = noticias.filter((item) => {
        const coincideCategoria =
            categoriaActiva === "Todas" || item.categoria === categoriaActiva;
        const texto = `${item.titulo} ${item.resumen}`.toLowerCase();
        const coincideTexto = texto.includes(textoBusqueda.toLowerCase());
        return coincideCategoria && coincideTexto;
    });

    if (filtradas.length === 0) {
        grid.innerHTML = "<p>No se encontraron noticias con ese filtro.</p>";
        return;
    }

    grid.innerHTML = filtradas
        .map(
            (item) => `
            <article class="news-card">
                <div>
                    <span class="badge">${item.categoria}</span>
                    <span class="date"> • ${item.fecha}</span>
                    <h3>${item.titulo}</h3>
                    <p>${item.resumen}</p>
                </div>
                <button class="read-btn" data-id="${item.id}">Leer noticia</button>
            </article>
        `
        )
        .join("");

    document.querySelectorAll(".read-btn").forEach((btn) => {
        btn.addEventListener("click", () => abrirNoticia(Number(btn.dataset.id)));
    });
}

function abrirNoticia(id) {
    const noticia = noticias.find((n) => n.id === id);
    if (!noticia) return;

    document.getElementById("modal-category").textContent = noticia.categoria;
    document.getElementById("modal-title").textContent = noticia.titulo;
    document.getElementById("modal-date").textContent = noticia.fecha;
    document.getElementById("modal-body").textContent = noticia.contenido;
    modal.showModal();
}

searchInput.addEventListener("input", (e) => {
    textoBusqueda = e.target.value.trim();
    renderNoticias();
});

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        categoriaActiva = btn.dataset.category;
        renderNoticias();
    });
});

closeModalBtn.addEventListener("click", () => modal.close());

renderNoticias();