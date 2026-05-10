const musica = document.getElementById("musica");

function abrirCarta(){
    document.getElementById("pantalla1").classList.remove("active");
    document.getElementById("pantalla2").classList.add("active");
    musica.play();
}

function mostrarMensaje(){
    document.querySelector(".sobre").classList.add("abierto");

    setTimeout(()=>{
        document.getElementById("pantalla2").classList.remove("active");
        document.getElementById("pantalla3").classList.add("active");
    },4000);
}

/* LLUVIA */

function crearLluvia(){
    const lluvia = document.querySelector(".lluvia");

    setInterval(()=>{
        const elemento = document.createElement("div");

        if(Math.random()>0.5){
            elemento.innerHTML="🌸";
            elemento.classList.add("petalo");
        }else{
            elemento.innerHTML="❤️";
            elemento.classList.add("corazon");
        }

        elemento.style.left=Math.random()*100+"vw";
        elemento.style.fontSize=Math.random()*25+20+"px";
        elemento.style.animationDuration=Math.random()*4+4+"s";

        lluvia.appendChild(elemento);

        setTimeout(()=>{
            elemento.remove();
        },8000);

    },300);
}

crearLluvia();