(function(){
    "use strict";

    function iniciar(){
        if (document.getElementById("burbujaVideoSorpresa")) return;

        const opciones = [
            { icono: "Imagenes/icono1.png", video: "video/perro.mp4", etiqueta: "Abrir video de perro" },
            { icono: "Imagenes/icono2.png", video: "video/mapache.mp4", etiqueta: "Abrir video de mapache" }
        ];

        const burbuja = document.createElement("button");
        burbuja.id = "burbujaVideoSorpresa";
        burbuja.type = "button";
        burbuja.className = "burbuja-video";

        const imagen = document.createElement("img");
        imagen.alt = "";
        burbuja.appendChild(imagen);

        const popup = document.createElement("div");
        popup.className = "popup-video-burbuja";
        popup.setAttribute("role", "dialog");
        popup.setAttribute("aria-modal", "true");

        const caja = document.createElement("div");
        caja.className = "caja-video-burbuja";

        const cerrar = document.createElement("button");
        cerrar.type = "button";
        cerrar.className = "cerrar-video-burbuja";
        cerrar.setAttribute("aria-label", "Cerrar video");
        cerrar.textContent = "×";

        const video = document.createElement("video");
        video.className = "reproductor-burbuja";
        video.controls = true;
        video.playsInline = true;

        caja.append(cerrar, video);
        popup.appendChild(caja);
        document.body.append(burbuja, popup);

        let opcionActual;
        let temporizadorAparicion;
        let temporizadorOcultar;

        const aleatorio = (minimo, maximo) =>
            Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;

        function posicionAleatoria(){
            burbuja.style.left = aleatorio(8, 88) + "vw";
            burbuja.style.top = aleatorio(12, 82) + "vh";
            burbuja.style.right = "auto";
            burbuja.style.bottom = "auto";
        }

        function programarSiguiente(){
            window.clearTimeout(temporizadorAparicion);
            temporizadorAparicion = window.setTimeout(mostrar, aleatorio(35000, 90000));
        }

        function mostrar(){
            if (document.hidden || popup.classList.contains("activa")){
                programarSiguiente();
                return;
            }

            opcionActual = opciones[aleatorio(0, opciones.length - 1)];
            imagen.src = opcionActual.icono;
            burbuja.setAttribute("aria-label", opcionActual.etiqueta);
            posicionAleatoria();
            burbuja.classList.add("activa");

            window.clearTimeout(temporizadorOcultar);
            temporizadorOcultar = window.setTimeout(function(){
                burbuja.classList.remove("activa");
                programarSiguiente();
            }, 12000);
        }

        function cerrarPopup(){
            video.pause();
            video.removeAttribute("src");
            video.load();
            popup.classList.remove("activa");
            programarSiguiente();
        }

        burbuja.addEventListener("click", function(){
            window.clearTimeout(temporizadorOcultar);
            burbuja.classList.remove("activa");
            video.src = opcionActual.video;
            popup.classList.add("activa");
            video.play().catch(function(){});
        });

        cerrar.addEventListener("click", cerrarPopup);
        video.addEventListener("ended", cerrarPopup);
        popup.addEventListener("click", function(evento){
            if (evento.target === popup) cerrarPopup();
        });

        temporizadorAparicion = window.setTimeout(mostrar, aleatorio(1500, 3500));
    }

    if (document.readyState === "loading"){
        document.addEventListener("DOMContentLoaded", iniciar);
    } else {
        iniciar();
    }
})();
