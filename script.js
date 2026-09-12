/* ========================================================= */
/* ====================== ELEMENTOS ======================== */
/* ========================================================= */

const sobre = document.getElementById("sobre");

const portada = document.getElementById("portada");
const historia = document.getElementById("historia");
const futuro = document.getElementById("futuro");

const btnHistoria = document.getElementById("btnHistoria");
const btnFuturo = document.getElementById("btnFuturo");

const btnVolverPortada =
    document.getElementById("btnVolverPortada");

const btnVolverHistoria =
    document.getElementById("btnVolverHistoria");

const musica1 = document.getElementById("musica1");

const botonSonido =
    document.getElementById("botonSonido");

const iconoSonido =
    document.getElementById("iconoSonido");

const textoSonido =
    document.getElementById("textoSonido");

let musicaActiva = musica1;

let sonidoActivado = false;


/* ========================================================= */
/* ======================== MÚSICA ========================== */
/* ========================================================= */

function actualizarBotonSonido() {

    if (sonidoActivado) {

        iconoSonido.textContent = "🔊";

        textoSonido.textContent =
            "Música activada";

    } else {

        iconoSonido.textContent = "🔇";

        textoSonido.textContent =
            "Activar música";

    }

}


/* ========================================================= */
/* ===================== INICIAR MÚSICA ===================== */
/* ========================================================= */

function iniciarMusica() {

    if (sonidoActivado) {
        return;
    }

    musicaActiva = musica1;

    musica1.volume = 0.55;

    musica1.play()
        .then(() => {

            sonidoActivado = true;

            actualizarBotonSonido();

        })
        .catch(() => {});

}


document.addEventListener(
    "pointerdown",
    iniciarMusica,
    {
        once: true
    }
);


/* ========================================================= */
/* ==================== BOTÓN DE SONIDO ===================== */
/* ========================================================= */

botonSonido.addEventListener(
    "click",
    function(event) {

        event.stopPropagation();

        if (sonidoActivado) {

            musicaActiva.pause();

            sonidoActivado = false;

        } else {

            musicaActiva.play()
                .then(() => {

                    sonidoActivado = true;

                    actualizarBotonSonido();

                })
                .catch(() => {});

        }

        actualizarBotonSonido();

    }
);


/* ========================================================= */
/* ======================== SOBRE =========================== */
/* ========================================================= */

function abrirSobre() {

    sobre.classList.toggle("abierto");

    const texto =
        document.querySelector(".abrir-texto");

    if (
        sobre.classList.contains("abierto")
    ) {

        texto.textContent =
            "Carta abierta ❤️";

    } else {

        texto.textContent =
            "Toca el sobre para abrirlo";

    }

}


sobre.addEventListener(
    "click",
    abrirSobre
);


sobre.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Enter" ||
            event.key === " "
        ) {

            event.preventDefault();

            abrirSobre();

        }

    }
);


/* ========================================================= */
/* ======================= PÁGINA 2 ========================= */
/* ========================================================= */

btnHistoria.addEventListener(
    "click",
    function() {

        /*
            LA MÚSICA NO SE DETIENE.
            Sigue exactamente desde donde estaba.
        */

        portada.classList.remove("activa");

        historia.classList.add("activa");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);


/* ========================================================= */
/* ======================= PÁGINA 3 ========================= */
/* ========================================================= */

btnFuturo.addEventListener(
    "click",
    function() {

        /*
            LA MÚSICA SIGUE SONANDO.
        */

        historia.classList.remove("activa");

        futuro.classList.add("activa");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);


/* ========================================================= */
/* ================= VOLVER A PÁGINA 1 ====================== */
/* ========================================================= */

btnVolverPortada.addEventListener(
    "click",
    function() {

        historia.classList.remove("activa");

        portada.classList.add("activa");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);


/* ========================================================= */
/* ================= VOLVER A PÁGINA 2 ====================== */
/* ========================================================= */

btnVolverHistoria.addEventListener(
    "click",
    function() {

        futuro.classList.remove("activa");

        historia.classList.add("activa");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);


/* ========================================================= */
/* ======================= CONTADOR ========================= */
/* ========================================================= */

const fechaInicio =
    new Date("2026-07-10T00:00:00");


function actualizarContador() {

    const ahora =
        new Date();

    const diferencia =
        ahora - fechaInicio;

    if (diferencia < 0) {
        return;
    }

    const segundosTotales =
        Math.floor(
            diferencia / 1000
        );

    const dias =
        Math.floor(
            segundosTotales / 86400
        );

    const horas =
        Math.floor(
            (segundosTotales % 86400) / 3600
        );

    const minutos =
        Math.floor(
            (segundosTotales % 3600) / 60
        );

    const segundos =
        segundosTotales % 60;


    document.getElementById("dias")
        .textContent = dias;


    document.getElementById("horas")
        .textContent =
        String(horas).padStart(2, "0");


    document.getElementById("minutos")
        .textContent =
        String(minutos).padStart(2, "0");


    document.getElementById("segundos")
        .textContent =
        String(segundos).padStart(2, "0");

}


actualizarContador();


setInterval(
    actualizarContador,
    1000
);


/* ========================================================= */
/* ======================= PARTÍCULAS ======================= */
/* ========================================================= */

const particles =
    document.getElementById("particles");


for (let i = 0; i < 35; i++) {

    const particula =
        document.createElement("div");

    particula.classList.add(
        "particula"
    );

    particula.style.left =
        Math.random() * 100 + "%";

    particula.style.animationDuration =
        (5 + Math.random() * 8) + "s";

    particula.style.animationDelay =
        Math.random() * 8 + "s";


    const size =
        2 + Math.random() * 4;


    particula.style.width =
        size + "px";

    particula.style.height =
        size + "px";


    particles.appendChild(
        particula
    );

}


/* ========================================================= */
/* ====================== ANIMACIONES ======================= */
/* ========================================================= */

const elementos =
    document.querySelectorAll(
        ".timeline-item, .foto, .mensaje-final"
    );


const observer =
    new IntersectionObserver(
        function(entries) {

            entries.forEach(
                function(entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.style.animation =
                            "aparecer 1s ease forwards";

                        observer.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold: 0.15
        }
    );


elementos.forEach(
    function(elemento) {

        elemento.style.opacity = "0";

        observer.observe(
            elemento
        );

    }
);


/* ========================================================= */
/* ================== ESTADO INICIAL ======================== */
/* ========================================================= */

actualizarBotonSonido();