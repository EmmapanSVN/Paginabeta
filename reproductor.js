let canciones = [

"musica/Beauty And A Beat.mp3",

"musica/Cheerleader.mp3",

"musica/Look at the Sky.mp3",

"musica/Musician.mp3",

"musica/Shelter.mp3",

"musica/Rayando el Sol.mp3",

"musica/Close to You.mp3",

"musica/What Do You Mean.mp3",

"musica/Let Me Love You.mp3",

"musica/Sorry.mp3",

"musica/Island.mp3",

"musica/First Time.mp3",

"musica/Labios Compartidos.mp3",

"musica/Piece of You.mp3",

"musica/Delicate Weapon.mp3",

"musica/Addicted To You.mp3",

"musica/High On Life.mp3",

"musica/Don't You Worry Child.mp3",

"musica/Me Rehúso.mp3",

"musica/la niña futbolista.mp3",

"musica/Danza Kuduro.mp3",

"musica/Todos Me Miran.mp3",

"musica/Con los Ojos Cerrados.mp3",

"musica/1987.mp3",

"musica/No Quería Lastimarme.mp3",

"musica/Minero.mp3",

"musica/Inténtalo.mp3",

"musica/Fireflies.mp3",

"musica/Volverte A Ver.mp3",

"musica/Para Tu Amor.mp3",

"musica/Es Por Ti.mp3",

"musica/Me Enamora.mp3",

"musica/1, 2, 3.mp3",

"musica/Bones.mp3",

"musica/Here With Me.mp3",

"musica/Read My Mind.mp3",

"musica/When You Were Young.mp3",

"musica/Shy Girl.mp3",

"musica/Baby Don't Give Up!.mp3",   

"musica/We Rise.mp3",

"musica/Fly.mp3",

"musica/Light.mp3",

"musica/le hace falta un beso.mp3",

"musica/Lethal-Drug.mp3",

"musica/Paparazzi.mp3",

"musica/Gnarly.mp3",

"musica/Me Hace Falta.mp3",

"musica/superestrella.mp3",

];


let indice = localStorage.getItem("indiceCancion") || 0;


let audio = document.getElementById("audio");

let repetirActivo = localStorage.getItem("repetirCancion") === "true";

actualizarBotonRepetir();


// recuperar canción

audio.src = canciones[indice];


// recuperar tiempo

let tiempo = localStorage.getItem("tiempoCancion");


if(tiempo){

audio.currentTime = tiempo;

}



// guardar posición

setInterval(()=>{

localStorage.setItem(
"tiempoCancion",
audio.currentTime
);


},1000);




// mostrar nombre correcto

document.getElementById("nombreCancion").innerHTML =
canciones[indice]
.replace("musica/","")
.replace(".mp3","");





function playPause(){


let boton = document.getElementById("play");


if(audio.paused){

audio.play();

boton.innerHTML="⏸";

}

else{

audio.pause();

boton.innerHTML="▶️";

}


}




function siguiente(){


indice++;


if(indice >= canciones.length){

indice=0;

}


cambiarCancion();


}




function anterior(){


indice--;


if(indice < 0){

indice=canciones.length-1;

}


cambiarCancion();


}




function aleatoria(){


indice = Math.floor(
Math.random()*canciones.length
);


cambiarCancion();


}


function repetirCancion(){


repetirActivo = !repetirActivo;

localStorage.setItem(
"repetirCancion",
repetirActivo
);

actualizarBotonRepetir();


}


function actualizarBotonRepetir(){


let boton = document.getElementById("repetir");


if(!boton){

return;

}


if(repetirActivo){

boton.classList.add("activo");
boton.title = "Repetir activado";

}

else{

boton.classList.remove("activo");
boton.title = "Repetir cancion";

}


}




function cambiarCancion(){


audio.src=canciones[indice];


audio.play();



localStorage.setItem(
"indiceCancion",
indice
);



document.getElementById("nombreCancion").innerHTML =

canciones[indice]
.replace("musica/","")
.replace(".mp3","");


}

audio.addEventListener("ended", function(){

    if(repetirActivo){

        audio.currentTime = 0;
        audio.play();
        return;

    }

    siguiente();

});

audio.addEventListener("loadedmetadata", function(){

    progreso.max = audio.duration;

    duracion.innerHTML = formatoTiempo(audio.duration);

});


// cuando cambia de pagina mantiene reproducción

window.onload=function(){


audio.volume = localStorage.getItem("volumen") || 1;


}






// volumen

document.getElementById("volumen").oninput=function(){


audio.volume=this.value;


localStorage.setItem(
"volumen",
this.value
);


}

// BARRA DE PROGRESO


let progreso = document.getElementById("progreso");

let actual = document.getElementById("actual");

let duracion = document.getElementById("duracion");




// cuando carga la canción obtiene duración

audio.addEventListener("loadedmetadata", function(){


progreso.max = audio.duration;


duracion.innerHTML = formatoTiempo(audio.duration);


});




// actualizar barra mientras suena

audio.addEventListener("timeupdate", function(){


progreso.value = audio.currentTime;


actual.innerHTML = formatoTiempo(audio.currentTime);


});




// mover la canción con la barra

progreso.addEventListener("input", function(){


audio.currentTime = progreso.value;


});


// convertir segundos a minutos

function formatoTiempo(segundos){


let minutos = Math.floor(segundos / 60);


let segundosRestantes = Math.floor(segundos % 60);



if(segundosRestantes < 10){

segundosRestantes = "0" + segundosRestantes;

}


return minutos + ":" + segundosRestantes;


}

function minimizar(){

let reproductor = document.querySelector(".reproductor");

reproductor.classList.toggle("mini");


let boton = document.querySelector(".minimizar");


if(reproductor.classList.contains("mini")){

boton.innerHTML="🔼";

}else{

boton.innerHTML="➖";

}

}



let reproductor = document.querySelector(".reproductor");

let boton = document.querySelector(".minimizar");



if(reproductor.classList.contains("mini")){


boton.innerHTML="🔼";


}

else{


boton.innerHTML="➖";


}

localStorage.setItem(
"cancionActual",
indice
);

let guardada = localStorage.getItem("cancionActual");

if(guardada){

indice = Number(guardada);

}

audio.addEventListener("timeupdate",()=>{

localStorage.setItem(
"tiempo",
audio.currentTime
);

localStorage.setItem(
"cancion",
indice
);

});

window.addEventListener("load",()=>{


let guardada = localStorage.getItem("cancion");


if(guardada){

indice = Number(guardada);

audio.src = canciones[indice];


audio.currentTime = localStorage.getItem("tiempo") || 0;

}

});
