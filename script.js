// Menú móvil
const btnMenu = document.getElementById("btn-menu");
const nav = document.getElementById("nav-principal");
if (btnMenu && nav) {
    btnMenu.onclick = () => nav.classList.toggle("abierto");
}

// Acordeón (Inicio)
document.querySelectorAll("[data-abrir]").forEach((btn) => {
    btn.onclick = () => {
        document.getElementById(btn.dataset.abrir).classList.toggle("oculto");
    };
});

// Carrusel de imágenes (Inicio)
const foto = document.getElementById("imagen-carrusel");
if (foto) {
    const fotos = ["Carrucel/imagen_1.jpg", "Carrucel/imagen_2.jpg", "Carrucel/imagen_3.jpg", "Carrucel/imagen_4.jpg"];
    const btnAnterior = document.getElementById("btn-anterior");
    const btnPausa = document.getElementById("btn-pausa");
    const btnSiguiente = document.getElementById("btn-siguiente");
    let i = 0;
    let pausa = false;
    let timer = setInterval(siguiente, 3000);

    function mostrar(indice) {
        i = indice;
        if (i >= fotos.length) i = 0;
        if (i < 0) i = fotos.length - 1;
        foto.src = fotos[i];
    }

    function siguiente() {
        mostrar(i + 1);
    }

    btnSiguiente.addEventListener("click", siguiente);
    btnAnterior.addEventListener("click", () => mostrar(i - 1));
    btnPausa.addEventListener("click", () => {
        pausa = !pausa;
        if (pausa) {
            clearInterval(timer);
            btnPausa.textContent = "Reanudar";
        } else {
            timer = setInterval(siguiente, 3000);
            btnPausa.textContent = "Pausar";
        }
    });
}

// Filtro por categoría (Productos)
document.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.onclick = () => {
        document.querySelector("[data-cat].activo").classList.remove("activo");
        btn.classList.add("activo");
        document.querySelectorAll(".card").forEach((card) => {
            const visible = btn.dataset.cat === "todos" || card.dataset.cat === btn.dataset.cat;
            card.classList.toggle("oculto", !visible);
        });
    };
});

// Detalle al hacer clic (Productos y Galería)
document.querySelectorAll(".card").forEach((card) => {
    card.onclick = () => card.querySelector(".detalle").classList.toggle("oculto");
});

// Pestañas (Nosotros)
document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.onclick = () => {
        document.querySelector("[data-tab].activo").classList.remove("activo");
        btn.classList.add("activo");
        document.querySelectorAll(".panel-tab").forEach((panel) => {
            panel.classList.toggle("oculto", panel.id !== btn.dataset.tab);
        });
    };
});

// Cargar más (Galería)
const btnMas = document.getElementById("btn-cargar-mas");
if (btnMas) {
    btnMas.onclick = () => {
        const ocultas = document.querySelectorAll(".extra.oculto");
        for (let i = 0; i < 2 && i < ocultas.length; i++) {
            ocultas[i].classList.remove("oculto");
        }
        if (ocultas.length <= 2) btnMas.classList.add("oculto");
    };
}

// Validación en tiempo real (Contacto)
const form = document.getElementById("form-contacto");
if (form) {
    const campos = form.querySelectorAll("input, textarea");
    const estado = document.getElementById("form-estado");

    function validarCampo(campo) {
        const esValido = campo.value.trim() !== "" && campo.checkValidity();
        campo.className = esValido ? "ok" : "error";
        campo.nextElementSibling.textContent = esValido ? "" : campo.validationMessage || "Campo obligatorio";
        return esValido;
    }

    campos.forEach((campo) => {
        campo.oninput = () => validarCampo(campo);
    });

    form.onsubmit = (e) => {
        e.preventDefault();
        let todoOk = true;
        campos.forEach((campo) => {
            if (!validarCampo(campo)) todoOk = false;
        });

        estado.textContent = todoOk ? "Mensaje enviado correctamente." : "Revisá los campos en rojo.";
        estado.className = "form-estado " + (todoOk ? "ok" : "error");
        if (todoOk) {
            form.reset();
            campos.forEach((campo) => (campo.className = ""));
        }
    };
}