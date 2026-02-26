// selecciona todas las cajas
document.addEventListener("DOMContentLoaded", function () {

    const botones = document.querySelectorAll(
        ".cuadro, .botonGris1, .botonGris2, .botonMorado"
    );

    botones.forEach(boton => {

        boton.addEventListener("click", () => {

            boton.classList.remove("rebote");
            void boton.offsetWidth;

            boton.classList.add("rebote");

        });
    });

});