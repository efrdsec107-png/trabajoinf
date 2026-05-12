function mostrarMensaje(){

    console.log(
        "Agenda 2030 activa"
    );

    alert(
        "La energía limpia ayuda a proteger el planeta 🌍"
    );
}

function contarFotos(){

    const fotos =
    document.querySelectorAll(".gallery img");

    document.getElementById("contador")
    .innerHTML =
    "Hay " + fotos.length + " fotos";
}




const formulario =
document.getElementById("formulario");



setInterval(()=>{

    console.log(
        "Proyecto Agenda 2030 funcionando"
    );

},3000);