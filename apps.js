const letras = document.querySelectorAll(".letra");

const pantallaAlfabeto = document.querySelector("#pantalla-alfabeto");
const pantalla = document.querySelector("#pantalla-aprendizaje");

const titulo = document.querySelector("#letra-seleccionada");
const descripcion = document.querySelector("#descripcion");
const imagen = document.querySelector("#imagen-letra");
const video = document.querySelector("#video-letra");

const letrasConVideo = ["J", "Ñ", "P", "Q", "X", "Z"];

letras.forEach(function(boton) {

    boton.addEventListener("click", function() {

        const letra = boton.dataset.letra;

        pantallaAlfabeto.style.display = "none";
        pantalla.style.display = "block";

        titulo.textContent = "Letra: " + letra;

        descripcion.textContent =
            "Aprende cómo realizar la seña de la letra " + letra + ".";

        if (letrasConVideo.includes(letra)) {

            imagen.style.display = "none";

            video.style.display = "block";
            video.src = "videos/" + letra + ".mp4";
            video.load();

        } else {

            video.pause();
            video.removeAttribute("src");
            video.style.display = "none";

            imagen.style.display = "block";
            imagen.src = letra + ".jpg";

        }

    });

});

const volver = document.querySelector("#volver");

volver.addEventListener("click", function() {

    video.pause();
    video.style.display = "none";

    pantalla.style.display = "none";
    pantallaAlfabeto.style.display = "block";

});

       
