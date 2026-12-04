// Botones "Conoce más" (menú e inicio): bajan a la sección Beneficios
const botonesConoce = document.querySelectorAll(".btn-conoce");
botonesConoce.forEach(function (boton) {
    boton.addEventListener("click", function () {
        cerrarMenu();
        document.getElementById("beneficios").scrollIntoView({ behavior: "smooth" });
    });
});

// Menú: colorear el enlace de la sección que se está viendo
const enlacesMenu = document.querySelectorAll(".nav-link");
const secciones = document.querySelectorAll("section[id]");

function marcarSeccionActual() {
    let seccionActual = "inicio";

    secciones.forEach(function (seccion) {
        // 150px = alto del menú fijo + un pequeño margen
        if (window.scrollY + 150 >= seccion.offsetTop) {
            seccionActual = seccion.id;
        }
    });

    // Si llegamos al final de la página, marcar la última sección
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
        seccionActual = secciones[secciones.length - 1].id;
    }

    enlacesMenu.forEach(function (enlace) {
        enlace.classList.remove("nav-link-activo");
        if (enlace.getAttribute("href") === "#" + seccionActual) {
            enlace.classList.add("nav-link-activo");
        }
    });
}

window.addEventListener("scroll", marcarSeccionActual);
marcarSeccionActual();

// Cuadro de contacto
// Los botones "Comenzar" (menú) y "Comenzar ahora" (inicio) abren el cuadro
const botonesComenzar = document.querySelectorAll(".btn-comenzar");
const contacto = document.getElementById("contacto");
const btnCerrar = document.getElementById("contacto-cerrar");
const formulario = document.getElementById("contacto-form");
const mensajeExito = document.getElementById("contacto-exito");

const campoNombre = document.getElementById("contacto-nombre");
const campoCorreo = document.getElementById("contacto-correo");
const campoMensaje = document.getElementById("contacto-mensaje");

botonesComenzar.forEach(function (boton) {
    boton.addEventListener("click", function () {
        cerrarMenu();
        formulario.reset();
        limpiarErrores();
        formulario.hidden = false;
        mensajeExito.hidden = true;
        contacto.showModal();
        campoNombre.focus();
    });
});

btnCerrar.addEventListener("click", function () {
    contacto.close();
});

// Cerrar al hacer clic fuera del cuadro
contacto.addEventListener("click", function (evento) {
    if (evento.target === contacto) {
        contacto.close();
    }
});

function mostrarError(campo, idError, texto) {
    document.getElementById(idError).textContent = texto;
    campo.classList.add("input-error");
    campo.setAttribute("aria-invalid", "true");
}

function limpiarErrores() {
    [campoNombre, campoCorreo, campoMensaje].forEach(function (campo) {
        campo.classList.remove("input-error");
        campo.removeAttribute("aria-invalid");
    });
    document.getElementById("error-nombre").textContent = "";
    document.getElementById("error-correo").textContent = "";
    document.getElementById("error-mensaje").textContent = "";
}

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    limpiarErrores();

    const nombre = campoNombre.value.trim();
    const correo = campoCorreo.value.trim();
    const mensaje = campoMensaje.value.trim();
    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let esValido = true;

    if (nombre === "") {
        mostrarError(campoNombre, "error-nombre", "Escribe tu nombre.");
        esValido = false;
    }

    if (correo === "") {
        mostrarError(campoCorreo, "error-correo", "Escribe tu correo electrónico.");
        esValido = false;
    } else if (!formatoCorreo.test(correo)) {
        mostrarError(campoCorreo, "error-correo", "El correo no es válido. Ejemplo: nombre@correo.com");
        esValido = false;
    }

    if (mensaje.length < 10) {
        mostrarError(campoMensaje, "error-mensaje", "Escribe un mensaje de al menos 10 caracteres.");
        esValido = false;
    }

    if (!esValido) {
        // Llevar el cursor al primer campo con error
        formulario.querySelector(".input-error").focus();
        return;
    }

    formulario.hidden = true;
    mensajeExito.hidden = false;
});

// Menú hamburguesa (tablet y celular)
const menuBoton = document.getElementById("menu-boton");
const nav = document.getElementById("nav");

function cerrarMenu() {
    nav.classList.remove("nav-abierto");
    menuBoton.setAttribute("aria-expanded", "false");
    menuBoton.setAttribute("aria-label", "Abrir menú");
}

menuBoton.addEventListener("click", function () {
    const abierto = nav.classList.toggle("nav-abierto");
    menuBoton.setAttribute("aria-expanded", abierto);
    menuBoton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
});

// Al elegir una opción del menú, se cierra
enlacesMenu.forEach(function (enlace) {
    enlace.addEventListener("click", cerrarMenu);
});

// Cerrar el menú al tocar fuera de él
document.addEventListener("click", function (evento) {
    const dentroDelMenu = nav.contains(evento.target) || menuBoton.contains(evento.target);
    if (nav.classList.contains("nav-abierto") && !dentroDelMenu) {
        cerrarMenu();
    }
});

// Cerrar el menú con la tecla Esc
document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
        cerrarMenu();
    }
});

// Cerrar el menú cuando la persona baja o sube por la página
let scrollAlAbrir = 0;
menuBoton.addEventListener("click", function () {
    scrollAlAbrir = window.scrollY;
});
window.addEventListener("scroll", function () {
    if (nav.classList.contains("nav-abierto") && Math.abs(window.scrollY - scrollAlAbrir) > 60) {
        cerrarMenu();
    }
});

// Si la pantalla vuelve a ser grande, el menú se cierra
window.addEventListener("resize", function () {
    if (window.innerWidth > 1023) {
        cerrarMenu();
    }
});
