(function () {
    "use strict";

    function iniciarBurbujasDecorativas() {
        if (document.querySelector(".capa-burbujas-decorativas")) return;

        const capa = document.createElement("div");
        capa.className = "capa-burbujas-decorativas";
        capa.setAttribute("aria-hidden", "true");
        const sonido = document.getElementById("sonidoBurbuja");
        let temporizadorReaparicion;
        let temporizadorEmpuje;
        let burbujasReventadas = 0;
        const burbujas = [];
        const videosPremio = ["video/premio1.mp4", "video/premio2.mp4", "video/premio3.mp4"];

        const popupPremio = document.createElement("div");
        popupPremio.className = "popup-premio-burbuja";
        popupPremio.innerHTML =
            '<div class="caja-premio-burbuja" role="dialog" aria-modal="true" aria-label="Video premio">' +
                '<button class="cerrar-premio-burbuja" type="button" aria-label="Cerrar premio">×</button>' +
                '<p>¡Encontraste un premio!</p>' +
                '<video class="video-premio-burbuja" controls playsinline></video>' +
            '</div>';
        document.body.appendChild(popupPremio);

        const videoPremio = popupPremio.querySelector(".video-premio-burbuja");
        const cerrarPremio = function () {
            videoPremio.pause();
            videoPremio.removeAttribute("src");
            videoPremio.load();
            popupPremio.classList.remove("visible");
        };
        popupPremio.querySelector(".cerrar-premio-burbuja").addEventListener("click", cerrarPremio);
        popupPremio.addEventListener("click", function (evento) {
            if (evento.target === popupPremio) cerrarPremio();
        });

        const intentarPremio = function () {
            burbujasReventadas += 1;
            if (burbujasReventadas < 12 || Math.random() >= 0.05) return;

            burbujasReventadas = 0;
            videoPremio.src = videosPremio[Math.floor(Math.random() * videosPremio.length)];
            popupPremio.classList.add("visible");
            videoPremio.play().catch(function () {});
        };

        window.pausarBurbujasDecorativas = function (duracion) {
            window.clearTimeout(temporizadorReaparicion);
            capa.classList.add("ocultas");
            temporizadorReaparicion = window.setTimeout(function () {
                capa.classList.remove("ocultas");
            }, duracion);
        };

        const reproducirPop = function () {
            if (!sonido) return;
            sonido.pause();
            sonido.currentTime = 0;
            sonido.play().catch(function () {});
        };

        for (let i = 0; i < 20; i += 1) {
            const burbuja = document.createElement("button");
            const imagen = document.createElement("img");
            const numeroImagen = (i % 9) + 1;

            burbuja.type = "button";
            burbuja.className = "burbuja-decorativa";
            burbuja.tabIndex = -1;
            burbuja.style.setProperty("--duracion", (12 + Math.random() * 9).toFixed(2) + "s");
            burbuja.style.setProperty("--retraso", (-Math.random() * 20).toFixed(2) + "s");
            burbuja.style.setProperty("--giro", (Math.random() * 5 - 2.5).toFixed(2) + "deg");
            burbuja.style.setProperty("--posicion-x", (2 + Math.random() * 91).toFixed(2) + "%");
            const desvioX = (Math.random() * 150 - 75).toFixed(0);
            burbuja.style.setProperty("--desvio-x", desvioX + "px");
            burbuja.style.setProperty("--desvio-medio", (Number(desvioX) * -0.35).toFixed(0) + "px");
            burbuja.style.setProperty("--empuje-x", "0px");
            burbuja.style.setProperty("--empuje-y", "0px");

            imagen.src = "Imagenes/burbuja" + numeroImagen + ".jpg";
            imagen.alt = "";
            burbuja.appendChild(imagen);
            burbuja.addEventListener("click", function () {
                reproducirPop();
                burbuja.classList.remove("pop");
                void burbuja.offsetWidth;
                burbuja.classList.add("pop");
                intentarPremio();
            });
            burbuja.addEventListener("animationend", function (evento) {
                if (evento.animationName === "pop-burbuja") {
                    burbuja.classList.remove("pop");
                }
            });
            capa.appendChild(burbuja);
            burbujas.push(burbuja);
        }

        document.addEventListener("pointermove", function (evento) {
            const radio = 150;
            const fuerzaMaxima = 42;

            burbujas.forEach(function (burbuja) {
                const rectangulo = burbuja.getBoundingClientRect();
                const centroX = rectangulo.left + rectangulo.width / 2;
                const centroY = rectangulo.top + rectangulo.height / 2;
                const distanciaX = centroX - evento.clientX;
                const distanciaY = centroY - evento.clientY;
                const distancia = Math.hypot(distanciaX, distanciaY);

                if (distancia > radio || distancia === 0) return;

                const intensidad = (1 - distancia / radio) * fuerzaMaxima;
                burbuja.style.setProperty("--empuje-x", (distanciaX / distancia * intensidad).toFixed(1) + "px");
                burbuja.style.setProperty("--empuje-y", (distanciaY / distancia * intensidad).toFixed(1) + "px");
            });

            window.clearTimeout(temporizadorEmpuje);
            temporizadorEmpuje = window.setTimeout(function () {
                burbujas.forEach(function (burbuja) {
                    burbuja.style.setProperty("--empuje-x", "0px");
                    burbuja.style.setProperty("--empuje-y", "0px");
                });
            }, 90);
        });

        document.body.appendChild(capa);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarBurbujasDecorativas);
    } else {
        iniciarBurbujasDecorativas();
    }
}());
