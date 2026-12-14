const letras = document.querySelectorAll(".letra");

const pantallaAlfabeto = document.querySelector("#pantalla-alfabeto");
const pantalla = document.querySelector("#pantalla-aprendizaje");

const titulo = document.querySelector("#letra-seleccionada");
const descripcion = document.querySelector("#descripcion");
const imagen = document.querySelector("#imagen-letra");

letras.forEach(function(boton) {

    boton.addEventListener("click", function() {

        const letra = boton.dataset.letra;

        pantallaAlfabeto.style.display = "none";
        pantalla.style.display = "block";

        titulo.textContent = "Letra: " + letra;

        descripcion.textContent =
            "Aprende cómo realizar la seña de la letra " + letra + ".";

        imagen.src = "Imagenes/" + letra + ".jpg";

    });

});
