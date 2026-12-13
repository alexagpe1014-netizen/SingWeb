const letras = document.querySelectorAll(".letra");

const titulo = document.querySelector("#letra-seleccionada");
const descripcion = document.querySelector("#descripcion");

letras.forEach(function(boton) {

    boton.addEventListener("click", function() {

        const letra = boton.dataset.letra;

        titulo.textContent = "Letra: " + letra;

        descripcion.textContent =
            "Has seleccionado la letra " + letra +
            ". Aquí podrás aprender su seña en LSM.";