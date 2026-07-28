// ---------------- GALERIA SECRETA ----------------

function abrirGaleria(){

let fotos = document.getElementById("fotos");

fotos.style.display = "flex";



let sonido = document.getElementById("sonidoGaleria");


if(sonido){

sonido.play();

}



document.getElementById("mensaje").innerHTML =
"𝐆𝐫𝐚𝐜𝐢𝐚𝐬 𝐩𝐨𝐫 𝐞𝐧𝐬𝐞ñ𝐚𝐫𝐦𝐞 𝐪𝐮𝐞 𝐥𝐚 𝐦𝐞𝐣𝐨𝐫 𝐩𝐚𝐫𝐭𝐞 𝐝𝐞 𝐥𝐨𝐬 𝐫𝐞𝐜𝐮𝐞𝐫𝐝𝐨𝐬 𝐧𝐨 𝐞𝐬 𝐞𝐥 𝐥𝐮𝐠𝐚𝐫, 𝐬𝐢𝐧𝐨 𝐜𝐨𝐧 𝐪𝐮𝐢é𝐧 𝐥𝐨𝐬 𝐜𝐨𝐦𝐩𝐚𝐫𝐭𝐞𝐬";


}


function cerrarGaleria(){

let fotos = document.getElementById("fotos");


fotos.style.display = "none";


document.getElementById("mensaje").innerHTML =
"🔒 La galería permanece oculta";


}



// ---------------- VIDEO EMERGENTE ----------------


function cerrarVideo(){


let ventana = document.getElementById("popupVideo");

let video = document.getElementById("miVideo");


video.pause();

video.currentTime=0;


ventana.style.display="none";


}




// ---------------- POPUPS AL CARGAR ----------------


window.addEventListener("load", function(){

    // video después de 10 segundos
    setTimeout(function(){

        let video = document.getElementById("popupVideo");
        let player = document.getElementById("miVideo");

        if(video && player){
            video.style.display = "flex";
            player.currentTime = 0;
            player.play().catch(function(){});
        }

    }, 50000);


    // imagen después de 5 segundos
    setTimeout(function(){

        let imagen = document.getElementById("popupImagen");

        if(imagen){

            imagen.style.display = "flex";

            let sonido = document.getElementById("sonidoPopup");

            if(sonido){
                sonido.play();
            }

        }

    }, 5000);

});

// ---------------- VIDEO CAMBIO DE TEXTO ----------------



let miVideo = document.getElementById("miVideo");


if(miVideo){


miVideo.addEventListener("timeupdate",function(){


let restante = miVideo.duration - miVideo.currentTime;



if(restante <= 8){

    let titulo = document.getElementById("tituloVideo");

    if(titulo){
        titulo.innerHTML =
        "✨ ¡Ahora tienes un Emma autista contigo! ✨";
    }

}

});




miVideo.addEventListener("ended",function(){


document.getElementById("popupVideo").style.display="none";


});


}





// ---------------- MUSICA ----------------

let canciones=[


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

"musica/1, 2, 3.mp3",

"musica/Bones.mp3",

"musica/Here With Me.mp3",

"musica/Read My Mind.mp3",

"musica/When You Were Young.mp3",

"musica/Paparazzi.mp3",

"musica/Shy Girl.mp3",

"musica/Baby Don't Give Up!.mp3",   

"musica/We Rise.mp3",

"musica/Fly.mp3",

"musica/Light.mp3",

"musica/le hace falta un beso.mp3",

"musica/Lethal-Drug.mp3",

"musica/Gnarly.mp3",

"musica/Me Hace Falta.mp3",

"musica/superestrella.mp3",

];


let indice = 0;


let audio = document.getElementById("audio");

let nombre = document.getElementById("nombreCancion");


if(audio && nombre){


audio.src = canciones[indice];


nombre.innerHTML = canciones[indice]
.replace("musica/","")
.replace(".mp3","");


}

function playPause(){


if(audio.paused){

audio.play();

document.getElementById("play").innerHTML="⏸";

}

else{

audio.pause();

document.getElementById("play").innerHTML="▶️";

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





function cambiarCancion(){


audio.src = canciones[indice];


audio.play();



nombre.innerHTML = canciones[indice]
.replace("musica/","")
.replace(".mp3","");


}




// volumen

let volumen = document.getElementById("volumen");

if(volumen){

volumen.oninput=function(){

audio.volume=this.value;

};

}

// cuando termina pasa a la siguiente

if(audio){

audio.addEventListener("ended",function(){

siguiente();

});

}


// barra de progreso

if(audio){

audio.addEventListener("timeupdate",function(){


let progreso=document.getElementById("progreso");


if(progreso){

progreso.value =
(audio.currentTime / audio.duration)*100 || 0;

}


});

}

// cerrar popup imagen


function cerrarImagen(){

    let popup = document.getElementById("popupImagen");

    if(popup){

        popup.style.display = "none";

    }

}


/* GIF VIDEO */

let videoPrincipal = document.getElementById("videoPrincipal");


if(videoPrincipal){


videoPrincipal.addEventListener("play",function(){


let izquierda = document.getElementById("gifIzquierda");

let derecha = document.getElementById("gifDerecha");



if(izquierda && derecha){


izquierda.style.display="block";

derecha.style.display="block";


setTimeout(()=>{


izquierda.style.display="none";

derecha.style.display="none";


},8000);


}


});


}

// ---------- DATOS ROTATIVOS ----------

let datos = [

{
titulo:"𝑨 𝑨𝒍𝒊 𝒏𝒐 𝒍𝒆 𝒈𝒖𝒔𝒕𝒂 𝒆𝒍 𝒑𝒂𝒔𝒕𝒆𝒍...",
texto:"𝘗𝘦𝘳𝘰 𝘦𝘴 𝘧𝘢𝘯á𝘵𝘪𝘤𝘢 𝘥𝘦 𝘧𝘭𝘢𝘯𝘦𝘴 𝘺 𝘨𝘦𝘭𝘢𝘵𝘪𝘯𝘢𝘴. 𝘵𝘢𝘮𝘣𝘪𝘦𝘯 𝘦𝘴 𝘤𝘢𝘵𝘢𝘥𝘰𝘳𝘢 𝘥𝘦 𝘨𝘢𝘭𝘭𝘦𝘵𝘢𝘴, 𝘥𝘪𝘤𝘦𝘯 𝘲𝘶𝘦 𝘴𝘶 𝘱𝘢𝘭𝘢𝘥𝘢𝘳 𝘦𝘴 𝘴𝘦𝘭𝘦𝘤𝘵𝘪𝘷𝘰 𝘱𝘢𝘳𝘢 𝘱𝘰𝘴𝘵𝘳𝘦𝘴, 𝘥𝘢𝘵𝘰 𝘤𝘶𝘳𝘪𝘰𝘴𝘰 𝘲𝘶𝘦 𝘱𝘰𝘤𝘢 𝘨𝘦𝘯𝘵𝘦 𝘴𝘢𝘣𝘦.",
imagen:"imagenes/info1.jpg"
},

{
titulo:"𝑬𝒙𝒊𝒔𝒕𝒆 𝒖𝒏 𝒊𝒏𝒕𝒆𝒏𝒔𝒐 𝒅𝒆𝒃𝒂𝒕𝒆 𝒆𝒏𝒕𝒓𝒆 𝑳𝒐𝒔 𝑴𝒂𝒛𝒂𝒑𝒂𝒏𝒆𝒔 𝒚 𝒍𝒐𝒔 𝑵𝒖𝒈𝒔",
texto:"𝘚𝘦 𝘪𝘯𝘵𝘦𝘯𝘴𝘪𝘧𝘪𝘤𝘢𝘳𝘰𝘯 𝘭𝘰𝘴 𝘥𝘦𝘣𝘢𝘵𝘦𝘴 𝘺 𝘦𝘯𝘧𝘳𝘦𝘯𝘵𝘢𝘮𝘪𝘦𝘯𝘵𝘰𝘴 𝘦𝘯𝘵𝘳𝘦 𝘢𝘮𝘣𝘰𝘴 𝘣𝘢𝘯𝘥𝘰𝘴. ¿𝘲𝘶𝘦 𝘴𝘢𝘣𝘳𝘢 𝘮𝘦𝘫𝘰𝘳?¿𝘲𝘶𝘦 𝘴𝘢𝘣𝘳𝘢 𝘱𝘦𝘰𝘳?¿𝘩𝘢𝘣𝘳𝘢 𝘢𝘭𝘨𝘰 𝘣𝘶𝘦𝘯𝘰 𝘥𝘦 𝘦𝘴𝘵𝘢 𝘮𝘦𝘻𝘤𝘭𝘢?",
imagen:"imagenes/info2.jpg"
},

{
titulo:"𝑴𝑨𝑵𝑨 𝒆𝒏 𝒗𝒊𝒗𝒐 𝒆𝒍 𝒏𝒖𝒆𝒗𝒐 𝒉𝒊𝒕 𝒑𝒂𝒓𝒂 𝒍𝒐𝒔 𝒎𝒂𝒔 𝒄𝒉𝒂𝒗𝒐𝒔 𝒚 𝒒𝒖𝒆 𝒎𝒆𝒏𝒔𝒐𝒔 𝒍𝒐𝒔 𝒒𝒖𝒆 𝒏𝒐 𝒍𝒐𝒔 𝒕𝒐𝒑𝒆𝒏",
texto:"𝘔𝘈𝘕𝘈 𝘪𝘤𝘰𝘯𝘪𝘤𝘢 𝘣𝘢𝘯𝘥𝘢 𝘲𝘶𝘦 𝘩𝘢𝘤𝘦 𝘶𝘯𝘰𝘴 𝘥𝘪𝘢𝘴 𝘵𝘰𝘤𝘰 𝘦𝘯 𝘭𝘢 𝘔𝘪𝘯𝘦𝘳𝘷𝘢 𝘴𝘪𝘨𝘶𝘦 𝘤𝘢𝘶𝘴𝘢𝘯𝘥𝘰 𝘧𝘶𝘳𝘰𝘳, 𝘪𝘯𝘤𝘭𝘶𝘴𝘰 𝘦𝘴𝘵𝘢𝘥𝘪𝘴𝘵𝘪𝘤𝘢𝘴 𝘮𝘶𝘦𝘴𝘵𝘳𝘢𝘯 𝘲𝘶𝘦 𝘦𝘴 𝘮𝘢𝘴 𝘦𝘴𝘤𝘶𝘤𝘩𝘢𝘥𝘰 𝘲𝘶𝘦 𝘑𝘶𝘴𝘵𝘪𝘯 𝘉𝘪𝘦𝘣𝘦𝘳 𝘦𝘯 𝘚𝘱𝘰𝘵𝘪𝘧𝘺. 𝘩𝘢𝘴𝘵𝘢 𝘺𝘰 𝘮𝘦 𝘥𝘪 𝘦𝘭 𝘴𝘢𝘤𝘰𝘯 𝘥𝘦 𝘰𝘯𝘥𝘢 𝘱𝘰𝘳 𝘭𝘦𝘦𝘳 𝘦𝘴𝘢 𝘵𝘳𝘦𝘮𝘦𝘯𝘥𝘢 𝘸𝘦𝘷𝘢𝘥𝘢 𝘱𝘦𝘳𝘰 𝘯𝘰 𝘤𝘳𝘦𝘰 ¿𝘰 𝘴𝘪?",
imagen:"imagenes/info3.jpg"
},

{
titulo:"𝑩𝒐𝒕𝒊𝒕𝒂𝒔 𝑽𝒂𝒒𝒖𝒆𝒓𝒂𝒔, 𝑳𝒂 𝒏𝒖𝒆𝒗𝒂 𝒔𝒆𝒏𝒔𝒂𝒄𝒊𝒐𝒏 𝒅𝒆 𝒍𝒂 𝒎𝒐𝒅𝒂",
texto:"𝘓𝘢𝘴 𝘣𝘰𝘵𝘪𝘵𝘢𝘴 𝘷𝘢𝘲𝘶𝘦𝘳𝘢𝘴 𝘴𝘦 𝘩𝘢𝘯 𝘤𝘰𝘯𝘷𝘦𝘳𝘵𝘪𝘥𝘰 𝘦𝘯 𝘶𝘯 𝘮𝘶𝘴𝘵-𝘩𝘢𝘷𝘦 𝘦𝘯 𝘦𝘭 𝘢𝘳𝘮𝘢𝘳𝘪𝘰 𝘥𝘦 𝘭𝘰𝘴 𝘧𝘢𝘴𝘩𝘪𝘰𝘯𝘪𝘴𝘵𝘢𝘴, 𝘤𝘰𝘮𝘣𝘪𝘯𝘢𝘯 𝘤𝘰𝘯 𝘵𝘰𝘥𝘰 𝘺 𝘭𝘦 𝘥𝘢𝘯 𝘶𝘯 𝘵𝘰𝘲𝘶𝘦 𝘦𝘴𝘱𝘦𝘤𝘪𝘢𝘭 𝘢 𝘤𝘶𝘢𝘭𝘲𝘶𝘪𝘦𝘳 𝘰𝘶𝘵𝘧𝘪𝘵, 𝘦𝘯 𝘦𝘴𝘱𝘦𝘤𝘪𝘢𝘭 𝘴𝘪 𝘴𝘦 𝘭𝘭𝘢𝘮𝘢𝘯 𝘈𝘭𝘪𝘵𝘻𝘦𝘭.",
imagen:"imagenes/info4.jpg"
},

{
titulo:"𝑨𝒕𝒆𝒏𝒕𝒂 𝒂 𝒍𝒐𝒔 𝒔𝒆𝒄𝒓𝒆𝒕𝒐𝒔, 𝒑𝒖𝒆𝒅𝒆 𝒉𝒂𝒃𝒆𝒓 𝒄𝒐𝒅𝒊𝒈𝒐𝒔 𝒐𝒄𝒖𝒍𝒕𝒐𝒔 𝒆𝒏 𝒍𝒂 𝒑𝒂𝒈𝒊𝒏𝒂",
texto:"𝘗𝘶𝘦𝘥𝘦 𝘲𝘶𝘦 𝘩𝘢𝘺𝘢𝘴 𝘷𝘪𝘴𝘵𝘰 𝘯𝘶𝘮𝘦𝘳𝘰𝘴 𝘴𝘪𝘯 𝘳𝘢𝘻𝘰𝘯 𝘢𝘱𝘢𝘳𝘦𝘯𝘵𝘦, 𝘴𝘪 𝘷𝘦𝘻 𝘢𝘭𝘨𝘶𝘯𝘰𝘴 𝘯𝘰 𝘥𝘶𝘥𝘦𝘴 𝘦𝘯 𝘥𝘪𝘳𝘪𝘨𝘪𝘳𝘵𝘦 𝘢 𝘭𝘢 𝘱𝘦𝘴𝘵𝘢ñ𝘢 𝘥𝘦 𝘙𝘦𝘦𝘥𝘦𝘮 𝘢 𝘤𝘰𝘥𝘦 𝘱𝘢𝘳𝘢 𝘷𝘦𝘳 𝘲𝘶𝘦 𝘴𝘰𝘳𝘱𝘳𝘦𝘴𝘢 𝘵𝘪𝘦𝘯𝘦𝘯, 𝘱𝘶𝘦𝘥𝘦𝘯 𝘴𝘦𝘳 𝘤𝘰𝘴𝘢𝘴 𝘪𝘯𝘵𝘦𝘳𝘦𝘴𝘢𝘯𝘵𝘦𝘴 𝘰 𝘯𝘰",
imagen:"imagenes/info5.jpg"
},

{
titulo:"𝑬𝒏𝒎𝒂𝒓𝒄𝒂𝒏 𝒍𝒂 𝒎𝒊𝒓𝒂𝒅𝒂",
texto:"𝘓𝘰𝘴 𝘭𝘦𝘯𝘵𝘦𝘴 𝘢𝘤𝘵ú𝘢𝘯 𝘤𝘰𝘮𝘰 𝘶𝘯 𝘮𝘢𝘳𝘤𝘰 𝘱𝘢𝘳𝘢 𝘵𝘶𝘴 𝘰𝘫𝘰𝘴, 𝘩𝘢𝘤𝘪𝘦𝘯𝘥𝘰 𝘲𝘶𝘦 𝘳𝘦𝘴𝘢𝘭𝘵𝘦𝘯 𝘮á𝘴, 𝘥𝘦𝘧𝘪𝘯𝘢𝘯 𝘵𝘶𝘴 𝘤𝘦𝘫𝘢𝘴 𝘺 𝘭𝘦 𝘥𝘦𝘯 𝘮𝘶𝘤𝘩𝘢 𝘱𝘦𝘳𝘴𝘰𝘯𝘢𝘭𝘪𝘥𝘢𝘥 𝘢 𝘵𝘶𝘴 𝘧𝘢𝘤𝘤𝘪𝘰𝘯𝘦𝘴",
imagen:"imagenes/info6.jpg"
},

{
titulo:"𝑺𝒂𝒍 + 𝙈𝙖𝙨𝙖 = 𝘾𝙝𝙪𝙧𝙧𝙤 𝘼𝙯𝙪𝙘𝙖𝙧𝙖𝙙𝙤?",
texto:"𝘚𝘦𝘨ú𝘯 𝘶𝘯𝘢 𝘥𝘦 𝘭𝘢𝘴 𝚏𝚞𝚎𝚗𝚝𝚎𝚜 𝚌𝚘𝚗𝚏𝚒𝚊𝚋𝚕𝚎𝚜 𝚗𝚘𝚜 𝚕𝚕𝚎𝚐𝚊𝚛𝚘𝚗 𝚒𝚗𝚏𝚘𝚛𝚖𝚎𝚜 𝚚𝚞𝚎 𝚎𝚕 𝚜𝚊𝚋𝚘𝚛 𝚌𝚊𝚛𝚊𝚌𝚝𝚎𝚛𝚒𝚜𝚝𝚒𝚌𝚘 𝚍𝚎𝚕 𝚌𝚑𝚞𝚛𝚛𝚘 𝚎𝚜 𝚜𝚒𝚖𝚙𝚕𝚎𝚖𝚎𝚗𝚝𝚎 𝚌𝚕𝚘𝚛𝚞𝚛𝚘 𝚍𝚎 𝚜𝚘𝚍𝚒𝚘, 𝚘𝚜𝚎𝚊𝚜𝚎 𝚂𝙰𝙻!!! 𝚚𝚞𝚒𝚎𝚗 𝚜𝚎 𝚕𝚎 𝚘𝚌𝚞𝚛𝚛𝚊 𝚙𝚘𝚗𝚎𝚛 𝚎𝚜𝚘 𝚎𝚗 𝚞𝚗 𝚑𝚎𝚕𝚊𝚍𝚘 𝚎𝚜𝚝𝚊 𝚌𝚘𝚖𝚎𝚝𝚒𝚎𝚗𝚍𝚘 𝚌𝚛𝚒𝚖𝚎𝚗 𝚊 𝚕𝚊 𝚙𝚊𝚝𝚛𝚒𝚊.",
imagen:"imagenes/info7.jpg"
},

{
titulo:"¡𝑨𝑻𝑬𝑵𝑪𝑰Ó𝑵! 𝑳𝒂 𝒂𝒚𝒖𝒅𝒂 𝒒𝒖𝒆 𝒏𝒆𝒄𝒆𝒔𝒊𝒕𝒂𝒔 𝒆𝒔𝒕á 𝒂 𝒔𝒐𝒍𝒐 𝒖𝒏𝒂 𝒍𝒍𝒂𝒎𝒂𝒅𝒂 𝒅𝒆 𝒅𝒊𝒔𝒕𝒂𝒏𝒄𝒊𝒂",
texto:"¿𝘚𝘪𝘦𝘯𝘵𝘦𝘴 𝘲𝘶𝘦 𝘦𝘭 𝘥í𝘢 𝘴𝘦 𝘵𝘦 𝘤𝘰𝘮𝘱𝘭𝘪𝘤𝘢 𝘺 𝘵𝘦 𝘪𝘯𝘷𝘢𝘥𝘦 𝘦𝘭 𝘣𝘢𝘫ó𝘯? ¡𝘕𝘰 𝘱𝘪𝘦𝘳𝘥𝘢𝘴 𝘵𝘪𝘦𝘮𝘱𝘰! 𝘓𝘭𝘢𝘮𝘢 𝘥𝘦 𝘪𝘯𝘮𝘦𝘥𝘪𝘢𝘵𝘰 𝘢 𝘯𝘶𝘦𝘴𝘵𝘳𝘰 𝘴𝘦𝘳𝘷𝘪𝘤𝘪𝘰 𝘥𝘦 𝘦𝘮𝘦𝘳𝘨𝘦𝘯𝘤𝘪𝘢 '𝘌𝘮𝘮𝘢'. 𝘛𝘢𝘭 𝘤𝘰𝘮𝘰 𝘭𝘰 𝘷𝘦𝘴 𝘦𝘯 𝘯𝘶𝘦𝘴𝘵𝘳𝘢 𝘶𝘯𝘪𝘥𝘢𝘥 𝘥𝘦 𝘳𝘦𝘴𝘱𝘶𝘦𝘴𝘵𝘢 𝘳á𝘱𝘪𝘥𝘢, 𝘯𝘰𝘴 𝘵𝘰𝘮𝘢𝘮𝘰𝘴 𝘵𝘶 𝘣𝘪𝘦𝘯𝘦𝘴𝘵𝘢𝘳 𝘮𝘶𝘺 𝘦𝘯 𝘴𝘦𝘳𝘪𝘰. 𝘜𝘯 𝘮𝘪𝘦𝘮𝘣𝘳𝘰 𝘥𝘦 𝘯𝘶𝘦𝘴𝘵𝘳𝘰 𝘦𝘲𝘶𝘪𝘱𝘰 '𝘌𝘮𝘮𝘢', 𝘵𝘰𝘵𝘢𝘭𝘮𝘦𝘯𝘵𝘦 𝘤𝘢𝘱𝘢𝘤𝘪𝘵𝘢𝘥𝘰 𝘺 𝘦𝘲𝘶𝘪𝘱𝘢𝘥𝘰 𝘤𝘰𝘯 𝘭𝘢 ú𝘭𝘵𝘪𝘮𝘢 𝘵𝘦𝘤𝘯𝘰𝘭𝘰𝘨í𝘢 𝘦𝘯 𝘵é𝘤𝘯𝘪𝘤𝘢𝘴 𝘱𝘢𝘳𝘢 𝘭𝘦𝘷𝘢𝘯𝘵𝘢𝘳 𝘦𝘭 á𝘯𝘪𝘮𝘰, 𝘴𝘢𝘭𝘥𝘳á 𝘥𝘪𝘴𝘱𝘢𝘳𝘢𝘥𝘰 𝘢 𝘵𝘶 𝘦𝘯𝘤𝘶𝘦𝘯𝘵𝘳𝘰 𝘱𝘢𝘳𝘢 𝘢𝘺𝘶𝘥𝘢𝘳𝘵𝘦 𝘢 𝘴𝘦𝘯𝘵𝘪𝘳𝘵𝘦 𝘮𝘦𝘫𝘰𝘳. ¡𝘓𝘭𝘢𝘮𝘢 𝘺𝘢 𝘺 𝘳𝘦𝘤𝘶𝘱𝘦𝘳𝘢 𝘵𝘶 𝘴𝘰𝘯𝘳𝘪𝘴𝘢 𝘦𝘯 𝘵𝘪𝘦𝘮𝘱𝘰 𝘳é𝘤𝘰𝘳𝘥!.",
imagen:"imagenes/info8.jpg"
},

{
titulo:"𝑳𝒂𝒔 𝒄𝒉𝒖𝒄𝒉𝒆𝒓𝒊𝒂𝒔 𝒎𝒂𝒔 𝒕𝒐𝒑 𝒂 𝒅𝒊𝒂 𝒅𝒆 𝒉𝒐𝒚",
texto:"𝘗𝘰𝘳 𝘲𝘶𝘦 𝘯𝘰 𝘦𝘴𝘵𝘢 𝘥𝘦 𝘮𝘢𝘴 𝘵𝘦𝘯𝘦𝘳 𝘶𝘯 𝘥𝘪𝘢 𝘥𝘦 𝘤𝘰𝘮𝘦𝘳 𝘤𝘰𝘤𝘩𝘪𝘯𝘢𝘥𝘢 𝘱𝘢𝘳𝘢 𝘤𝘰𝘯𝘤𝘦𝘯𝘵𝘪𝘳, 𝘥𝘪𝘤𝘦𝘯 𝘲𝘶𝘦 𝘦𝘴𝘵𝘰𝘮𝘢𝘨𝘰 𝘭𝘭𝘦𝘯𝘰 𝘤𝘰𝘳𝘢𝘻𝘰𝘯 𝘤𝘰𝘯𝘵𝘦𝘯𝘵𝘰.",
imagen:"imagenes/info9.jpg"
},

{
titulo:"𝑺𝒐𝒃𝒓𝒆𝒗𝒊𝒗𝒊𝒆𝒏𝒕𝒆𝒔 𝒅𝒆 𝒆𝒙𝒑𝒆𝒅𝒊𝒄𝒊𝒐𝒏 𝒆𝒏 𝒆𝒍 𝑷𝒐𝒍𝒐 𝒔𝒖𝒓",
texto:"𝘓𝘰𝘴 𝘴𝘰𝘣𝘳𝘦𝘷𝘪𝘷𝘪𝘦𝘯𝘵𝘦𝘴 𝘥𝘦 𝘭𝘢 𝘦𝘹𝘱𝘦𝘥𝘪𝘤𝘪ó𝘯 𝘢𝘭 𝘗𝘰𝘭𝘰 𝘚𝘶𝘳 𝘦𝘯𝘧𝘳𝘦𝘯𝘵𝘢𝘳𝘰𝘯 𝘤𝘰𝘯𝘥𝘪𝘤𝘪𝘰𝘯𝘦𝘴 𝘦𝘹𝘵𝘳𝘦𝘮𝘢𝘴, 𝘪𝘯𝘤𝘭𝘶𝘺𝘦𝘯𝘥𝘰 𝘵𝘦𝘮𝘱𝘦𝘳𝘢𝘵𝘶𝘳𝘢𝘴 𝘣𝘢𝘫𝘰 𝘤𝘦𝘳𝘰, 𝘵𝘰𝘳𝘮𝘦𝘯𝘵𝘢𝘴 𝘥𝘦 𝘯𝘪𝘦𝘷𝘦 𝘺 𝘭𝘢 𝘧𝘢𝘭𝘵𝘢 𝘥𝘦 𝘳𝘦𝘤𝘶𝘳𝘴𝘰𝘴, 𝘥𝘦𝘮𝘰𝘴𝘵𝘳𝘢𝘯𝘥𝘰 𝘶𝘯𝘢 𝘪𝘯𝘤𝘳𝘦í𝘣𝘭𝘦 𝘳𝘦𝘴𝘪𝘴𝘵𝘦𝘯𝘤𝘪𝘢 𝘺 𝘥𝘦𝘵𝘦𝘳𝘮𝘪𝘯𝘢𝘤𝘪ó𝘯 𝘱𝘢𝘳𝘢 𝘴𝘶𝘱𝘦𝘳𝘢𝘳 𝘭𝘰𝘴 𝘥𝘦𝘴𝘢𝘧í𝘰𝘴 𝘥𝘦𝘭 𝘦𝘯𝘵𝘰𝘳𝘯𝘰 𝘩𝘰𝘴𝘵𝘪𝘭, 𝘴𝘦 𝘮𝘦𝘯𝘤𝘪𝘰𝘯𝘢 𝘵𝘢𝘮𝘣𝘪𝘦𝘯 𝘲𝘶𝘦 𝘱𝘦𝘴𝘦 𝘲𝘶𝘦 𝘦𝘯𝘵𝘳𝘦 𝘭𝘰𝘴 𝘴𝘰𝘣𝘳𝘦𝘷𝘪𝘷𝘪𝘦𝘯𝘵𝘦𝘴 𝘴𝘦 𝘦𝘯𝘤𝘰𝘯𝘵𝘳𝘢𝘣𝘢 𝘶𝘯𝘢 𝘱𝘪𝘳𝘳𝘶ñ𝘢 𝘭𝘰𝘨𝘳𝘰 𝘴𝘰𝘣𝘳𝘦𝘷𝘪𝘷𝘪𝘳 𝘺𝘢 𝘲𝘶𝘦 𝘭𝘢𝘴 𝘣𝘰𝘵𝘢𝘴 𝘥𝘦 𝘯𝘪𝘦𝘷𝘦 𝘦𝘳𝘢𝘯 𝘤𝘰𝘮𝘰 2 𝘷𝘦𝘤𝘦𝘴 𝘴𝘶 𝘵𝘢𝘮𝘢ñ𝘰.",
imagen:"imagenes/info10.jpg"
},

{
titulo:"𝑬𝒍 𝑹𝒆𝒈𝒓𝒆𝒔𝒐 𝒅𝒆𝒍 𝑹𝒆𝒚 𝒅𝒆 𝒍𝒂 𝑬𝒍𝒆𝒄𝒕𝒓ó𝒏𝒊𝒄𝒂 𝑶𝒕𝒂𝒌𝒖",
texto:"𝘗𝘰𝘳𝘵𝘦𝘳 𝘙𝘰𝘣𝘪𝘯𝘴𝘰𝘯 𝘩𝘢 𝘤𝘰𝘯𝘴𝘰𝘭𝘪𝘥𝘢𝘥𝘰 𝘴𝘶 𝘩𝘪𝘴𝘵ó𝘳𝘪𝘤𝘢 𝘳𝘦𝘭𝘢𝘤𝘪ó𝘯 𝘤𝘰𝘯 𝘦𝘭 𝘶𝘯𝘪𝘷𝘦𝘳𝘴𝘰 𝘝𝘰𝘤𝘢𝘭𝘰𝘪𝘥 𝘢𝘭 𝘭𝘢𝘯𝘻𝘢𝘳 𝘶𝘯𝘢 𝘤𝘰𝘭𝘢𝘣𝘰𝘳𝘢𝘤𝘪ó𝘯 𝘰𝘧𝘪𝘤𝘪𝘢𝘭 𝘥𝘦𝘯𝘵𝘳𝘰 𝘥𝘦𝘭 𝘦𝘹𝘪𝘵𝘰𝘴𝘰 𝘷𝘪𝘥𝘦𝘰𝘫𝘶𝘦𝘨𝘰 𝘳í𝘵𝘮𝘪𝘤𝘰 𝘏𝘢𝘵𝘴𝘶𝘯𝘦 𝘔𝘪𝘬𝘶: 𝘊𝘖𝘓𝘖𝘙𝘍𝘜𝘓 𝘚𝘛𝘈𝘎𝘌! (𝘗𝘳𝘰𝘫𝘦𝘤𝘵 𝘚𝘌𝘒𝘈𝘐). 𝘕𝘰 𝘦𝘴 𝘶𝘯 𝘴𝘦𝘤𝘳𝘦𝘵𝘰 𝘲𝘶𝘦 𝘗𝘰𝘳𝘵𝘦𝘳 𝘙𝘰𝘣𝘪𝘯𝘴𝘰𝘯 𝘦𝘴 𝘶𝘯 𝘢𝘱𝘢𝘴𝘪𝘰𝘯𝘢𝘥𝘰 𝘥𝘦 𝘭𝘢 𝘤𝘶𝘭𝘵𝘶𝘳𝘢 𝘫𝘢𝘱𝘰𝘯𝘦𝘴𝘢 𝘺 𝘥𝘦 𝘭𝘰𝘴 𝘴𝘪𝘯𝘵𝘦𝘵𝘪𝘻𝘢𝘥𝘰𝘳𝘦𝘴 𝘥𝘦 𝘷𝘰𝘻 (𝘳𝘦𝘤𝘰𝘳𝘥𝘦𝘮𝘰𝘴 𝘴𝘶 𝘤𝘭á𝘴𝘪𝘤𝘰 𝘚𝘢𝘥 𝘔𝘢𝘤𝘩𝘪𝘯𝘦 𝘰 𝘭𝘢 𝘤𝘳𝘦𝘢𝘤𝘪ó𝘯 𝘥𝘦 𝘴𝘶 𝘱𝘳𝘰𝘱𝘪𝘰 𝘴𝘰𝘧𝘵𝘸𝘢𝘳𝘦 𝘗𝘰-𝘶𝘵𝘢). 𝘚𝘪𝘯 𝘦𝘮𝘣𝘢𝘳𝘨𝘰, 𝘭𝘢 𝘨𝘳𝘢𝘯 𝘣𝘰𝘮𝘣𝘢 𝘲𝘶𝘦 𝘩𝘢 𝘵𝘰𝘮𝘢𝘥𝘰 𝘱𝘰𝘳 𝘴𝘰𝘳𝘱𝘳𝘦𝘴𝘢 𝘢 𝘭𝘰𝘴 𝘧𝘢𝘯á𝘵𝘪𝘤𝘰𝘴 𝘦𝘴 𝘭𝘢 𝘭𝘭𝘦𝘨𝘢𝘥𝘢 𝘥𝘦 𝘶𝘯𝘢 𝘷𝘦𝘳𝘴𝘪ó𝘯 𝘝𝘪𝘳𝘵𝘶𝘢𝘭 𝘚𝘪𝘯𝘨𝘦𝘳 𝘤𝘰𝘮𝘱𝘭𝘦𝘵𝘢𝘮𝘦𝘯𝘵𝘦 𝘯𝘶𝘦𝘷𝘢 𝘥𝘦 𝘴𝘶 𝘮𝘦𝘨𝘢 𝘩𝘪𝘵 𝘊𝘏𝘌𝘌𝘙𝘓𝘌𝘈𝘋𝘌𝘙.",
imagen:"imagenes/info11.jpg",
},

{
titulo:"𝑬𝒍 𝒅𝒂𝒕𝒐 𝒄𝒊𝒆𝒏𝒕í𝒇𝒊𝒄𝒐: 𝑬𝒍 𝒔𝒆𝒔𝒈𝒐 𝒅𝒆 𝒍𝒂 𝒔𝒊𝒎𝒆𝒕𝒓í𝒂",
texto:"𝘓𝘰𝘴 𝘭𝘦𝘯𝘵𝘦𝘴 𝘴𝘪𝘮é𝘵𝘳𝘪𝘤𝘰𝘴 𝘵𝘪𝘦𝘯𝘥𝘦𝘯 𝘢 𝘦𝘯𝘮𝘢𝘳𝘤𝘢𝘳 𝘦𝘭 𝘳𝘰𝘴𝘵𝘳𝘰 𝘺 𝘦𝘲𝘶𝘪𝘭𝘪𝘣𝘳𝘢𝘳 𝘭𝘢𝘴 𝘧𝘢𝘤𝘤𝘪𝘰𝘯𝘦𝘴. 𝘊𝘶𝘢𝘯𝘥𝘰 𝘢𝘭𝘨𝘶𝘪𝘦𝘯 𝘲𝘶𝘦 𝘶𝘴𝘢 𝘭𝘦𝘯𝘵𝘦𝘴 𝘴𝘦 𝘭𝘰𝘴 𝘲𝘶𝘪𝘵𝘢 𝘺 𝘥𝘦𝘴𝘤𝘶𝘣𝘳𝘦𝘴 𝘲𝘶𝘦 𝘴𝘶 𝘳𝘰𝘴𝘵𝘳𝘰 𝘺𝘢 𝘦𝘳𝘢 𝘴𝘪𝘮é𝘵𝘳𝘪𝘤𝘰 𝘺 𝘢𝘳𝘮𝘰𝘯𝘪𝘰𝘴𝘰 𝘱𝘰𝘳 𝘴í 𝘴𝘰𝘭𝘰, 𝘦𝘭 𝘤𝘦𝘳𝘦𝘣𝘳𝘰 𝘭𝘰 𝘱𝘳𝘰𝘤𝘦𝘴𝘢 𝘤𝘰𝘮𝘰 𝘶𝘯𝘢 𝘴𝘰𝘳𝘱𝘳𝘦𝘴𝘢 𝘱𝘰𝘴𝘪𝘵𝘪𝘷𝘢, 𝘥𝘶𝘱𝘭𝘪𝘤𝘢𝘯𝘥𝘰 𝘭𝘢 𝘱𝘦𝘳𝘤𝘦𝘱𝘤𝘪ó𝘯 𝘥𝘦 𝘢𝘵𝘳𝘢𝘤𝘵𝘪𝘷𝘰. 𝘌𝘴𝘰 𝘦𝘹𝘱𝘭𝘪𝘤𝘢 𝘱𝘰𝘳 𝘲𝘶𝘦 𝘈𝘭𝘪 𝘤𝘰𝘯 𝘭𝘦𝘯𝘵𝘦𝘴 𝘺 𝘴𝘪𝘯 𝘭𝘦𝘯𝘵𝘦𝘴 𝘯𝘰 𝘥𝘦𝘫𝘢 𝘥𝘦 𝘷𝘦𝘳𝘴𝘦 𝘣𝘪𝘦𝘯.",
imagen:"imagenes/info12.jpg"
},

{
titulo:"𝙈𝙢𝙢",
texto:"𝙿𝚞𝚎𝚜... 𝚝𝚞 𝚜𝚊𝚋𝚛𝚊𝚜.",
imagen:"imagenes/info13.jpg"
},

{
titulo:"𝙔𝙪𝙥𝙞",
texto:"(𝚎𝚏𝚎𝚌𝚝𝚒𝚟𝚊𝚖𝚎𝚗𝚝𝚎 𝚎𝚜 𝚞𝚗 𝚢𝚞𝚙𝚒 𝚍𝚎 𝚏𝚎𝚕𝚒𝚌𝚒𝚍𝚊𝚍 𝚌𝚘𝚗 𝚝𝚘𝚍𝚊𝚜 𝚕𝚊𝚜 𝚍𝚎 𝚕𝚊 𝚕𝚎𝚢).",
imagen:"imagenes/info14.jpg"
},

{
titulo:"𝙀𝙡 𝙖𝙧𝙩𝙚 𝙙𝙚 𝙙𝙚𝙨𝙖𝙥𝙖𝙧𝙚𝙘𝙚𝙧 𝙚𝙣 𝙪𝙣 𝙢𝙪𝙣𝙙𝙤 𝙡𝙡𝙚𝙣𝙤 𝙙𝙚 𝙧𝙪𝙞𝙙𝙤",
texto:"𝚄𝚗𝚊 𝚏𝚘𝚝𝚘𝚐𝚛𝚊𝚏í𝚊 𝚚𝚞𝚎 𝚎𝚟𝚘𝚌𝚊 𝚗𝚘𝚜𝚝𝚊𝚕𝚐𝚒𝚊, 𝚙𝚊𝚣 𝚢 𝚞𝚗 𝚙𝚛𝚘𝚏𝚞𝚗𝚍𝚘 𝚊𝚒𝚜𝚕𝚊𝚖𝚒𝚎𝚗𝚝𝚘 𝚎𝚜𝚝é𝚝𝚒𝚌𝚘 𝚑𝚊 𝚎𝚗𝚌𝚎𝚗𝚍𝚒𝚍𝚘 𝚕𝚊𝚜 𝚊𝚕𝚊𝚛𝚖𝚊𝚜 𝚍𝚎 𝚕𝚘𝚜 𝚏𝚊𝚗á𝚝𝚒𝚌𝚘𝚜 𝚍𝚎 𝚕𝚊 𝚖ú𝚜𝚒𝚌𝚊 𝚎𝚕𝚎𝚌𝚝𝚛ó𝚗𝚒𝚌𝚊 𝚢 𝚎𝚕 𝚙𝚘𝚙 𝚊𝚕𝚝𝚎𝚛𝚗𝚊𝚝𝚒𝚟𝚘. 𝙴𝚗 𝚞𝚗 𝚙𝚊𝚒𝚜𝚊𝚓𝚎 𝚌𝚞𝚋𝚒𝚎𝚛𝚝𝚘 𝚙𝚘𝚛 𝚞𝚗 𝚖𝚊𝚛 𝚍𝚎 𝚏𝚕𝚘𝚛𝚎𝚜 𝚋𝚕𝚊𝚗𝚌𝚊𝚜 𝚢 𝚊𝚖𝚊𝚛𝚒𝚕𝚕𝚊𝚜, 𝚕𝚊 𝚜𝚒𝚕𝚞𝚎𝚝𝚊 𝚌𝚊𝚙𝚝𝚞𝚛𝚊 𝚎𝚕 𝚌𝚘𝚗𝚌𝚎𝚙𝚝𝚘 𝚙𝚎𝚛𝚏𝚎𝚌𝚝𝚘 𝚍𝚎 𝚕𝚊 𝚍𝚎𝚜𝚌𝚘𝚗𝚎𝚡𝚒ó𝚗.",
imagen:"imagenes/info15.jpg"
},

{
titulo:"𝙎𝙚 𝙧𝙚𝙥𝙤𝙧𝙩𝙖 𝙙𝙚 𝙪𝙣 𝙖𝙫𝙞𝙨𝙩𝙖𝙢𝙞𝙚𝙣𝙩𝙤 𝙙𝙚 𝙘𝙤𝙡𝙤𝙣𝙞𝙯𝙖𝙙𝙤𝙧𝙚𝙨 𝙚𝙣 𝙡𝙖 𝙖𝙣𝙩𝙖𝙧𝙩𝙞𝙙𝙖",
texto:"𝚂𝚎 𝚒𝚍𝚎𝚗𝚝𝚒𝚏𝚒𝚌𝚊𝚛𝚘𝚗 𝚍𝚘𝚜 𝚒𝚗𝚍𝚒𝚟𝚒𝚍𝚞𝚘𝚜 𝚌𝚘𝚗 𝚋𝚊𝚗𝚍𝚎𝚛𝚊 𝚎𝚗 𝚖𝚊𝚗𝚘, 𝚞𝚗𝚊 𝚖𝚊𝚚𝚞𝚒𝚗𝚊 𝚎𝚡𝚙𝚎𝚗𝚍𝚎𝚍𝚘𝚛𝚊 𝚢 𝚞𝚗 𝚒𝚐𝚕𝚞 𝚌𝚘𝚗 𝚍𝚘𝚜 𝚙𝚒𝚗𝚠𝚒𝚗𝚘𝚜 𝚊𝚑𝚒 𝚙𝚊𝚝𝚛𝚒𝚘𝚝𝚊𝚜 𝚝𝚊𝚖𝚋𝚒𝚎𝚗 𝚢 𝚍𝚎 𝚖𝚘𝚖𝚎𝚗𝚝𝚘 𝚜𝚎 𝚟𝚎𝚗 𝚌𝚑𝚒𝚕𝚕 𝚍𝚎 𝚌𝚘𝚓𝚘𝚗𝚎, 𝚜𝚎𝚐𝚞𝚒𝚛𝚎𝚖𝚘𝚜 𝚊𝚌𝚝𝚞𝚊𝚕𝚒𝚣𝚊𝚗𝚍𝚘 𝚎𝚕 𝚍𝚊𝚝𝚘 𝚙𝚎𝚛𝚘 𝚜𝚎 𝚟𝚎 𝚚𝚞𝚎 𝚑𝚊𝚜𝚝𝚊 𝚏𝚘𝚐𝚊𝚝𝚊 𝚝𝚒𝚎𝚗𝚎𝚗 𝚎𝚜𝚝𝚘𝚜 𝚌𝚘𝚕𝚘𝚗𝚒𝚣𝚊𝚍𝚘𝚛𝚎𝚜.",
imagen:"imagenes/info16.jpg"
},

{
titulo:"𝙋𝙖𝙨𝙞𝙤𝙣 𝙮 𝙙𝙧𝙖𝙢𝙖 𝙚𝙣 𝙚𝙡 𝙛𝙪𝙩𝙗𝙤𝙡: 𝙄𝙣𝙜𝙡𝙖𝙩𝙚𝙧𝙧𝙖 𝙫𝙨 𝙉𝙤𝙧𝙪𝙚𝙜𝙖",
texto:"𝘑𝘶𝘥𝘦 𝘉𝘦𝘭𝘭𝘪𝘯𝘨𝘩𝘢𝘮, 𝘰𝘮𝘦𝘨𝘢, 𝘦𝘴𝘵á 𝘥𝘦𝘴𝘵𝘳𝘰𝘻𝘢𝘥𝘰. 𝘓𝘢 𝘥𝘦𝘳𝘳𝘰𝘵𝘢 𝘢𝘯𝘵𝘦 𝘕𝘰𝘳𝘶𝘦𝘨𝘢 𝘩𝘢 𝘦𝘭𝘪𝘮𝘪𝘯𝘢𝘥𝘰 𝘢 𝘐𝘯𝘨𝘭𝘢𝘵𝘦𝘳𝘳𝘢 𝘥𝘦𝘭 𝘔𝘶𝘯𝘥𝘪𝘢𝘭, 𝘺 𝘦𝘭 𝘨𝘰𝘭𝘱𝘦 𝘮á𝘴 𝘥𝘶𝘳𝘰 𝘭𝘭𝘦𝘨𝘢 𝘤𝘰𝘯 𝘦𝘭 𝘨𝘰𝘭 𝘥𝘦𝘤𝘪𝘴𝘪𝘷𝘰 𝘮𝘢𝘳𝘤𝘢𝘥𝘰 𝘱𝘰𝘳 𝘴𝘶 𝘱𝘳𝘰𝘱𝘪𝘰 𝘯𝘰𝘷𝘪𝘰: 𝘦𝘭 𝘢𝘭𝘧𝘢 𝘌𝘳𝘭𝘪𝘯𝘨 𝘏𝘢𝘢𝘭𝘢𝘯𝘥.",
texto:"𝘊𝘶𝘢𝘯𝘥𝘰 𝘭𝘰𝘴 𝘷𝘪𝘬𝘪𝘯𝘨𝘰𝘴 𝘢𝘴𝘢𝘭𝘵𝘢𝘯 𝘦𝘭 𝘩𝘰𝘨𝘢𝘳 𝘥𝘦 𝘴𝘶 𝘴𝘦ñ𝘰𝘳, 𝘦𝘭 𝘫𝘰𝘷𝘦𝘯 𝘩𝘶𝘴𝘬𝘢𝘳𝘭 𝘑𝘶𝘥𝘦 𝘉𝘦𝘭𝘭𝘪𝘯𝘨𝘩𝘢𝘮 𝘦𝘴 𝘦𝘭 ú𝘯𝘪𝘤𝘰 𝘲𝘶𝘦 𝘲𝘶𝘦𝘥𝘢 𝘦𝘯 𝘱𝘪𝘦, 𝘳𝘰𝘥𝘦𝘢𝘥𝘰 𝘥𝘦 𝘴𝘢𝘯𝘨𝘳𝘦 𝘺 𝘤𝘦𝘯𝘪𝘻𝘢𝘴 𝘮𝘪𝘦𝘯𝘵𝘳𝘢𝘴 𝘭𝘶𝘤𝘩𝘢 𝘱𝘰𝘳 𝘴𝘶 𝘷𝘪𝘥𝘢. 𝘚𝘪𝘯 𝘦𝘮𝘣𝘢𝘳𝘨𝘰, 𝘭𝘭𝘢𝘮𝘢 𝘭𝘢 𝘢𝘵𝘦𝘯𝘤𝘪ó𝘯 𝘥𝘦 𝘌𝘳𝘭𝘪𝘯𝘨 𝘏å𝘭𝘢𝘯𝘥, 𝘦𝘭 𝘪𝘮𝘱𝘰𝘯𝘦𝘯𝘵𝘦 𝘫𝘢𝘳𝘭 𝘥𝘦𝘭 𝘤𝘭𝘢𝘯 𝘏å𝘭𝘢𝘯𝘥𝘪𝘯𝘨𝘢𝘳, 𝘲𝘶𝘪𝘦𝘯 𝘭𝘦 𝘱𝘦𝘳𝘥𝘰𝘯𝘢 𝘭𝘢 𝘷𝘪𝘥𝘢, 𝘱𝘦𝘳𝘰 𝘯𝘰 𝘱𝘰𝘳 𝘱𝘪𝘦𝘥𝘢𝘥. 𝘗𝘰𝘳 𝘧𝘢𝘴𝘤𝘪𝘯𝘢𝘤𝘪ó𝘯. 𝘈𝘴í 𝘲𝘶𝘦 𝘏å𝘭𝘢𝘯𝘥 𝘴𝘦 𝘭𝘭𝘦𝘷𝘢 𝘢 𝘉𝘦𝘭𝘭𝘪𝘯𝘨𝘩𝘢𝘮 𝘤𝘰𝘮𝘰 𝘣𝘰𝘵í𝘯 𝘥𝘦 𝘨𝘶𝘦𝘳𝘳𝘢.",

imagen:"imagenes/info17.jpg"
},



];




let posicionDato = 0;


function cambiarDato(){

let titulo = document.getElementById("tituloDato");
let texto = document.getElementById("textoDato");
let imagen = document.getElementById("imagenDato");


titulo.innerHTML = datos[posicionDato].titulo;

texto.innerHTML = datos[posicionDato].texto;

imagen.src = datos[posicionDato].imagen;


posicionDato++;


if(posicionDato >= datos.length){

posicionDato = 0;

}

}



// ESPERA A QUE TODO CARGUE

document.addEventListener("DOMContentLoaded",()=>{

cambiarDato();

setInterval(cambiarDato,5000);

const noticia = document.getElementById("datoCurioso");
if(noticia){
    noticia.addEventListener("click", cambiarDato);
    noticia.addEventListener("keydown", (evento)=>{
        if(evento.key === "Enter" || evento.key === " "){
            evento.preventDefault();
            cambiarDato();
        }
    });
}

});

window.addEventListener("load",()=>{


setTimeout(()=>{


let popupBeso = document.getElementById("popupBeso");

if(popupBeso){

popupBeso.style.display="flex";

}


},5000);


});



function cerrarBeso(){

let popupBeso = document.getElementById("popupBeso");

if(popupBeso){

popupBeso.style.display="none";

}

}

window.addEventListener("load",()=>{


setTimeout(()=>{


let aviso=document.getElementById("notificacionBeso");


if(aviso){

aviso.style.bottom="20px";

}


},5000);


});



function cerrarNotificacion(){


let notificacion = document.getElementById("notificacionBeso");

if(notificacion){

notificacion.style.display="none";
notificacion.style.bottom="-300px";

}


}

document.addEventListener("DOMContentLoaded", function(){

let botonCerrarBeso = document.getElementById("cerrarNotificacionBeso");

if(botonCerrarBeso){

botonCerrarBeso.addEventListener("click", cerrarNotificacion);

}

});

function mostrarSeccion(id){


let secciones = document.querySelectorAll(".seccion");


secciones.forEach(seccion=>{

seccion.classList.add("oculta");

});


document.getElementById(id)
.classList.remove("oculta");


}

function abrirVideo1(){


mostrarPopup(
"🍅🍅🍅🍅🍅",
"🍅𝑬𝒔𝒕𝒂 𝒈𝒖𝒆𝒓𝒓𝒂 𝒅𝒆 𝒕𝒐𝒎𝒂𝒕𝒆𝒔 𝒔𝒆 𝒑𝒐𝒔𝒑𝒐𝒏𝒆🍅",
"video/meme1.mp4"

);


}



function abrirVideo2(){


mostrarPopup(
"𝑪𝒂𝒅𝒂 𝒒𝒖𝒆 𝒄𝒓𝒖𝒄𝒆𝒎𝒐𝒔 𝒍𝒂 𝒄𝒂𝒍𝒍𝒆 𝒍𝒆 𝒉𝒂𝒄𝒆𝒔",
"𝘧𝘪𝘪𝘪𝘪𝘪𝘶𝘶𝘶𝘶𝘶𝘶𝘶𝘶𝘮𝘮𝘮𝘮𝘮𝘮𝘮𝘮𝘮",
"video/meme2.mp4"

);


}



function abrirVideo3(){


mostrarPopup(
"𝑬𝒔 𝒒𝒖𝒆 𝒍𝒂𝒔 𝒃𝒐𝒕𝒊𝒕𝒂𝒔 𝒍𝒂𝒔 𝒃𝒐𝒕𝒊𝒕𝒂𝒂𝒂𝒂𝒔",
"👢👢",
"video/meme3.mp4"

);


}

function abrirVideo4(){


mostrarPopup(
"⚽⚽Tu rola favorita este mundial⚽⚽",
"⚽(sale el rubius xd)⚽",
"video/futbol1.mp4"

);


}



function mostrarPopup(titulo,texto,video){


let popup=document.getElementById("videoPopup");

let player=document.getElementById("videoPopupPlayer");

let fuente=document.getElementById("fuenteVideo");



document.getElementById("tituloPopup").innerHTML=titulo;


document.getElementById("textoPopup").innerHTML=texto;



fuente.src=video;


player.load();



// mostrar popup

popup.style.display="flex";



// reproducir automáticamente

player.play();



// sonido de aparición

let sonido=document.getElementById("sonidoPopup");

if(sonido){

sonido.play();

}



// cuando termina el video

player.onended=function(){


cerrarPopup();


};



}






function cerrarPopup(){


let popup=document.getElementById("videoPopup");

let player=document.getElementById("videoPopupPlayer");



player.pause();


player.currentTime=0;



popup.style.display="none";


}

function desbloquear(){


let codigo =
document.getElementById("codigo").value;



let contenido =
document.getElementById("contenidoSecreto");


const codigosValidos = [
"OVERWACHITO", "SUSTO", "POCHITA", "ROCKY", "SPIDERMAN",
"ROBINSON", "MAINCRA", "DROGITAS", "EMPANADAS", "PACMAN", "ESPONJA", "PARISINA", "TRIGO+TRIGO", "FUTBOL", "FLORES",
];

if(codigosValidos.includes(codigo) && window.pausarBurbujasDecorativas){

window.pausarBurbujasDecorativas(180000);

}



contenido.innerHTML="";



if(codigo === "OVERWACHITO"){



contenido.innerHTML = `


<h2>
𝙎𝙚𝙘𝙧𝙚𝙩𝙤 𝙙𝙚𝙨𝙗𝙡𝙤𝙦𝙪𝙚𝙖𝙙𝙤: 𝙐𝙣𝙖𝙨 𝙥𝙖𝙧𝙩𝙞𝙙𝙖𝙨 𝙙𝙚 𝙊𝙫𝙚𝙧𝙬𝙖𝙩𝙘𝙝𝙞𝙩𝙤
</h2>


<p>
𝚂𝚒𝚗 𝚍𝚞𝚍𝚊 𝚊𝚕𝚐𝚞𝚗𝚊, 𝚎𝚕 𝚓𝚞𝚐𝚊𝚛 𝚞𝚗𝚊𝚜 𝚙𝚊𝚛𝚝𝚒𝚍𝚊𝚜 𝚍𝚎 𝚘𝚟𝚎𝚛𝚠𝚊𝚝𝚌𝚑𝚒𝚝𝚘 𝚌𝚘𝚗𝚝𝚒𝚐𝚘 𝚎𝚜 𝚝𝚘𝚍𝚊 𝚞𝚗𝚊 𝚎𝚡𝚙𝚎𝚛𝚒𝚎𝚗𝚌𝚒𝚊 𝚍𝚎 𝚋𝚞𝚎𝚗𝚘𝚜 𝚖𝚘𝚖𝚎𝚗𝚝𝚘𝚜 𝚢 𝚛𝚒𝚜𝚊𝚜, 𝚐𝚛𝚊𝚌𝚒𝚊𝚜 𝚙𝚘𝚛 𝚜𝚎𝚛 𝚝𝚊𝚗 𝚋𝚞𝚎𝚗𝚊 𝚌𝚘𝚖𝚙𝚊ñí𝚊 𝚢 𝚙𝚘𝚛 𝚌𝚘𝚖𝚙𝚊𝚛𝚝𝚒𝚛 𝚝𝚞 𝚝𝚒𝚎𝚖𝚙𝚘 𝚌𝚘𝚗𝚖𝚒𝚐𝚘.
</p>



<video width="400" controls autoplay loop>


<source src="video/overwatch1.mp4" type="video/mp4">


Tu navegador no soporta videos.


</video>


`;



}

else if(codigo === "SUSTO"){


let susto = document.getElementById("screamer");

let sonido = document.getElementById("sonidoScreamer");


susto.style.display="flex";


sonido.play();



setTimeout(()=>{


susto.style.display="none";


},3000);



}



else if(codigo === "POCHITA"){


contenido.innerHTML = `


<h2>
𝙎𝙚𝙘𝙧𝙚𝙩𝙤 𝙙𝙚𝙨𝙗𝙡𝙤𝙦𝙪𝙚𝙖𝙙𝙤: 𝙐𝙣𝙖 𝙛𝙤𝙧𝙢𝙖 𝙙𝙚 𝙨𝙚𝙧 𝙪𝙣𝙞𝙘𝙖
</h2>


<p>
𝙽𝚘 𝚌𝚊𝚋𝚎 𝚍𝚞𝚍𝚊 𝚚𝚞𝚎 𝚝𝚞 𝚏𝚘𝚛𝚖𝚊 𝚍𝚎 𝚜𝚎𝚛 𝚎𝚜 𝚞𝚗𝚒𝚌𝚊 𝚢 𝚎𝚜𝚙𝚎𝚌𝚒𝚊𝚕, 𝚐𝚛𝚊𝚌𝚒𝚊𝚜 𝚙𝚘𝚛 𝚌𝚘𝚖𝚙𝚊𝚛𝚝𝚒𝚛𝚕𝚊 𝚌𝚘𝚗𝚖𝚒𝚐𝚘.
</p>



<video width="400" controls autoplay loop>


<source src="video/pochita1.mp4" type="video/mp4">


Tu navegador no soporta videos.


</video>



`;



}

else if(codigo === "ROCKY"){


contenido.innerHTML = `


<h2>
𝙨𝙚𝙘𝙧𝙚𝙩𝙤 𝙙𝙚𝙨𝙗𝙡𝙤𝙦𝙪𝙚𝙖𝙙𝙤: 𝘼𝙡𝙜𝙤 𝙙𝙚 𝙤𝙩𝙧𝙤 𝙢𝙪𝙣𝙙𝙤
</h2>


<p>
El universo tardó 13.800 millones de años en crear los átomos que nos forman, solo para que coincidiéramos, si bien dicen que somos polvo de estrellas, pero tú brillas con una luz que eclipsa a cualquier constelación
<p>


<video width="400" controls autoplay loop>


<source src="video/rocky1.mp4" type="video/mp4">


Tu navegador no soporta videos.


</video>



`;



}


else if(codigo === "SPIDERMAN"){



contenido.innerHTML = `


<h2>
𝙎𝙚𝙘𝙧𝙚𝙩𝙤 𝙙𝙚𝙨𝙗𝙡𝙤𝙦𝙪𝙚𝙖𝙙𝙤: 𝘾𝙤𝙢𝙤 𝙨𝙞 𝙛𝙪𝙚𝙧𝙖 𝙚𝙡 𝙨𝙚𝙣𝙩𝙞𝙙𝙤 𝙖𝙧𝙖𝙘𝙣𝙞𝙙𝙤</𝙥>
</h2>


<p>
𝙴𝚗 𝚞𝚗 𝚞𝚗𝚒𝚟𝚎𝚛𝚜𝚘 𝚌𝚘𝚗 𝚒𝚗𝚏𝚒𝚗𝚒𝚝𝚊𝚜 𝚙𝚘𝚜𝚒𝚋𝚒𝚕𝚒𝚍𝚊𝚍𝚎𝚜 𝚢 𝚛𝚎𝚊𝚕𝚒𝚍𝚊𝚍𝚎𝚜, 𝚖𝚎 𝚊𝚕𝚎𝚐𝚛𝚊 𝚝𝚊𝚗𝚝𝚘 𝚚𝚞𝚎 𝚑𝚊𝚢𝚊𝚖𝚘𝚜 𝚌𝚘𝚒𝚗𝚌𝚒𝚍𝚒𝚍𝚘 𝚎𝚗 𝚎𝚜𝚝𝚊 ,  𝙽𝚞𝚗𝚌𝚊 𝚘𝚕𝚟𝚒𝚍𝚎𝚜 𝚚𝚞𝚎 𝚕𝚘 𝚚𝚞𝚎 𝚝𝚎 𝚑𝚊𝚌𝚎 𝚍𝚒𝚏𝚎𝚛𝚎𝚗𝚝𝚎 𝚎𝚜 𝚎𝚡𝚊𝚌𝚝𝚊𝚖𝚎𝚗𝚝𝚎 𝚕𝚘 𝚚𝚞𝚎 𝚝𝚎 𝚑𝚊𝚌𝚎 𝚎𝚜𝚙𝚎𝚌𝚒𝚊𝚕</p> 

<video width="400" controls autoplay loop>


<source src="video/spiderman1.mp4" type="video/mp4">


Tu navegador no soporta videos.


</video>

`;

}

else if(codigo === "ROBINSON"){



contenido.innerHTML = `


<h2>
𝙎𝙚𝙘𝙧𝙚𝙩𝙤 𝙙𝙚𝙨𝙗𝙡𝙤𝙦𝙪𝙚𝙖𝙙𝙤: 𝙈𝙞𝙨𝙢𝙤 𝙢𝙚𝙨 𝙖 𝙥𝙤𝙘𝙤𝙨 𝙙𝙞𝙖𝙨
</h2>


<p>
𝙴𝚕 𝚌𝚞𝚖𝚙𝚕𝚎𝚊ñ𝚘𝚜 𝚍𝚎 𝚋𝚘𝚋 𝚎𝚜𝚙𝚘𝚗𝚓𝚊 𝚎𝚜 𝚎𝚕 𝟷𝟺 𝚍𝚎 𝙹𝚞𝚕𝚒𝚘, 𝚊 𝚜𝚘𝚕𝚘 𝟻 𝚍𝚒𝚊𝚜 𝚍𝚎 𝚎𝚕 𝚍𝚎 𝚗𝚞𝚎𝚜𝚝𝚛𝚊 𝚌𝚑𝚒𝚌𝚊 𝚎𝚜𝚝𝚛𝚎𝚕𝚕𝚊, ¿𝙿𝚞𝚎𝚍𝚎𝚜 𝚌𝚛𝚎𝚎𝚛𝚕𝚘?
</p>



<video width="400" controls autoplay loop>


<source src="video/robinson1.mp4" type="video/mp4">


Tu navegador no soporta videos.


</video>

`;


}

else if(codigo === "ESPONJA"){



contenido.innerHTML = `


<h2>
𝙎𝙚𝙘𝙧𝙚𝙩𝙤 𝙙𝙚𝙨𝙗𝙡𝙤𝙦𝙪𝙚𝙖𝙙𝙤: 𝙈𝙞𝙨𝙢𝙤 𝙢𝙚𝙨 𝙖 𝙥𝙤𝙘𝙤𝙨 𝙙𝙞𝙖𝙨
</h2>


<p>
𝙴𝚕 𝚌𝚞𝚖𝚙𝚕𝚎𝚊ñ𝚘𝚜 𝚍𝚎 Porter Robinson 𝚎𝚜 𝚎𝚕 𝟷5 𝚍𝚎 𝙹𝚞𝚕𝚒𝚘, 𝚊 𝚜𝚘𝚕𝚘 4 𝚍𝚒𝚊𝚜 𝚍𝚎 𝚎𝚕 𝚍𝚎 𝚗𝚞𝚎𝚜𝚝𝚛𝚊 𝚌𝚑𝚒𝚌𝚊 𝚎𝚜𝚝𝚛𝚎𝚕𝚕𝚊, ¿𝙿𝚞𝚎𝚍𝚎𝚜 𝚌𝚛𝚎𝚎𝚛𝚕𝚘?
</p>



<video width="400" controls autoplay loop>


<source src="video/esponja1.mp4" type="video/mp4">


Tu navegador no soporta videos.


</video>

`;


}

else if(codigo === "PARISINA"){



contenido.innerHTML = `


<h2>
𝙎𝙚𝙘𝙧𝙚𝙩𝙤 𝙙𝙚𝙨𝙗𝙡𝙤𝙦𝙪𝙚𝙖𝙙𝙤: 𝙋𝙚𝙧𝙙𝙞𝙙𝙤𝙨 𝙮 𝙘𝙤𝙣 𝙙𝙚𝙢𝙖𝙨𝙞𝙖𝙙𝙖 𝙈𝙖𝙩𝙞𝙯
</h2>


<p>
𝘊𝘢𝘥𝘢 𝘷𝘦𝘻 𝘲𝘶𝘦 𝘯𝘰𝘴 𝘮𝘦𝘵𝘦𝘮𝘰𝘴 𝘰 𝘵𝘦 𝘢𝘤𝘰𝘮𝘱𝘢ñ𝘰 𝘢 𝘶𝘯𝘢 𝘗𝘢𝘳𝘪𝘴𝘪𝘯𝘢 𝘰 𝘔𝘰𝘥𝘢𝘵𝘦𝘭𝘢𝘴 𝘴𝘪𝘦𝘯𝘵𝘰 𝘲𝘶𝘦 𝘫𝘢𝘮𝘢𝘴 𝘴𝘢𝘭𝘥𝘳𝘦 𝘥𝘦 𝘢𝘩𝘪, 𝘺 𝘲𝘶𝘦 𝘯𝘰𝘴 𝘲𝘶𝘦𝘥𝘢𝘳𝘦𝘮𝘰𝘴 𝘢𝘵𝘳𝘢𝘱𝘢𝘥𝘰𝘴 𝘦𝘯 𝘦𝘴𝘦 𝘭𝘶𝘨𝘢𝘳 𝘱𝘢𝘳𝘢 𝘴𝘪𝘦𝘮𝘱𝘳𝘦, 𝘤𝘰𝘮𝘰 𝘦𝘯 𝘭𝘢 𝘱𝘦𝘭𝘪𝘤𝘶𝘭𝘢 𝘴𝘪𝘴𝘪𝘴𝘪


<video width="400" controls autoplay loop>


<source src="video/parisina1.mp4" type="video/mp4">


Tu navegador no soporta videos.


</video>

`;


}

else if(codigo === "TRIGO+TRIGO"){



contenido.innerHTML = `


<h2>
𝙎𝙚𝙘𝙧𝙚𝙩𝙤 𝙙𝙚𝙨𝙗𝙡𝙤𝙦𝙪𝙚𝙖𝙙𝙤: 𝙘𝙧𝙚𝙖𝙣𝙙𝙤 𝙗𝙖𝙢𝙗𝙞𝙣𝙖𝙨
</h2>


<p>
𝘏𝘢𝘴 𝘤𝘳𝘦𝘢𝘥𝘰 𝘷𝘪𝘥𝘢, 𝘷𝘪𝘥𝘢 𝘣𝘢𝘮𝘣𝘪𝘯𝘢𝘢𝘢𝘢𝘢𝘢

<video width="400" controls autoplay loop>


<source src="video/trigo+trigo.mp4" type="video/mp4">


Tu navegador no soporta videos.


</video>

`;


}

else if(codigo === "FLORES"){



contenido.innerHTML = `


<h2>
𝙎𝙚𝙘𝙧𝙚𝙩𝙤 𝙙𝙚𝙨𝙗𝙡𝙤𝙦𝙪𝙚𝙖𝙙𝙤: 𝙐𝙣𝙖 𝙛𝙡𝙤𝙧 𝙥𝙖𝙧𝙖 𝙤𝙩𝙧𝙖 𝙛𝙡𝙤𝙧
</h2>


<p>
𝑺𝒆 𝒔𝒖𝒑𝒐𝒏𝒆 𝒒𝒖𝒆 𝒆𝒍 𝑬𝒎𝒎𝒂 𝒅𝒆𝒍 𝒑𝒂𝒔𝒂𝒅𝒐 𝒕𝒆 𝒅𝒆𝒃𝒊𝒐 𝒅𝒆 𝒅𝒂𝒓 𝒖𝒏𝒂 𝒇𝒍𝒐𝒓, 𝒔𝒊 𝒏𝒐 𝒍𝒐 𝒉𝒊𝒛𝒐 𝒕𝒆 𝒅𝒐𝒚 𝒑𝒆𝒓𝒎𝒊𝒔𝒐 𝒅𝒆 𝒒𝒖𝒆 𝒍𝒆 𝒅𝒆𝒔 𝒖𝒏 𝒔𝒂𝒑𝒆 𝒂𝒍 𝒎𝒐𝒓𝒓𝒐 𝒐𝒍𝒗𝒊𝒅𝒂𝒅𝒊𝒛𝒐
</p>



<video width="400" controls autoplay loop>


<source src="video/flores1.mp4" type="video/mp4">


Tu navegador no soporta videos.


</video>

`;

}

else if(codigo === "FUTBOL"){



contenido.innerHTML = `


<h2>
𝙎𝙚𝙘𝙧𝙚𝙩𝙤 𝙙𝙚𝙨𝙗𝙡𝙤𝙦𝙪𝙚𝙖𝙙𝙤: 𝙏𝙪 𝙗𝙚𝙨𝙩 𝙨𝙤𝙣𝙜 𝙚𝙨𝙩𝙚 𝙢𝙪𝙣𝙙𝙞𝙖𝙡
</h2>


<p>
𝑳𝒂 𝒏𝒆𝒕𝒂 𝒔𝒊 𝒆𝒔𝒕𝒂 𝒃𝒊𝒆𝒏 𝒄𝒂𝒈𝒂𝒅𝒐 𝒉𝒂𝒉𝒂𝒉𝒂, 𝒑𝒆𝒓𝒐 𝒊𝒈𝒖𝒂𝒍 𝒒𝒖𝒆 𝒓𝒐𝒍𝒐𝒕𝒂 𝒆𝒉? 𝒉𝒂𝒄𝒆 𝒕𝒊𝒆𝒎𝒑𝒐 𝒆𝒏 𝒍𝒂 𝒄i𝒖𝒅𝒂𝒅🎶 🎶 🎶
</p>



<video width="400" controls autoplay loop>


<source src="video/futbol1.mp4" type="video/mp4">


Tu navegador no soporta videos.


</video>

`;

}


else if(codigo === "MAINCRA"){

contenido.innerHTML = `

<h2>
𝙎𝙚𝙘𝙧𝙚𝙩𝙤 𝙙𝙚𝙨𝙗𝙡𝙤𝙦𝙪𝙚𝙖𝙙𝙤: 𝙀𝙣𝙩𝙧𝙚 𝘽𝙡𝙤𝙦𝙪𝙚𝙨 𝙮 𝙈𝙞𝙣𝙖𝙨?
</h2>

<p>
𝚀𝚞é 𝚜𝚞𝚎𝚛𝚝𝚎 𝚚𝚞𝚎 𝚊𝚙𝚊𝚛𝚎𝚌𝚒𝚖𝚘𝚜 𝚎𝚗 𝚎𝚕 𝚖𝚒𝚜𝚖𝚘 𝚋𝚒𝚘𝚖𝚊 𝚍𝚎𝚕 𝚖𝚞𝚗𝚍𝚘 ,𝙼𝚎 𝚌𝚊𝚎𝚜 𝚝𝚊𝚗 𝚋𝚒𝚎𝚗 𝚚𝚞𝚎 𝚝𝚎 𝚍𝚎𝚓𝚊𝚛í𝚊 𝚍𝚎𝚌𝚘𝚛𝚊𝚛 𝚗𝚞𝚎𝚜𝚝𝚛𝚊 𝚋𝚊𝚜𝚎 𝚎𝚗𝚝𝚎𝚛𝚊... 𝚢 𝚖𝚒𝚛𝚊 𝚚𝚞𝚎 𝚎𝚜𝚘 𝚎𝚜 𝚞𝚗𝚊 𝚙𝚛𝚞𝚎𝚋𝚊 𝚛𝚎𝚊𝚕
</p>

<video width="400" controls autoplay loop>

<source src="video/minecraft1.mp4" type="video/mp4">

Tu navegador no soporta videos.

</video>

`;

}

else if(codigo === "DROGITAS"){

contenido.innerHTML = `

<h2>
𝙎𝙚𝙘𝙧𝙚𝙩𝙤 𝙙𝙚𝙨𝙗𝙡𝙤𝙦𝙪𝙚𝙖𝙙𝙤: 𝑵𝒐 𝒈𝒖𝒔𝒕𝒂𝒔 𝒖𝒏𝒂𝒔 𝒅𝒓𝒐𝒈𝒊𝒕𝒂𝒔?
</h2>

<p>
𝘉𝘢𝘯𝘥𝘢 𝘲𝘶𝘦 𝘰𝘤𝘶𝘱𝘢 𝘥𝘦 𝘥𝘳𝘰𝘨𝘪𝘵𝘢𝘴 𝘱𝘢𝘳𝘢 𝘤𝘰𝘯𝘵𝘢𝘳 𝘤𝘩𝘪𝘴𝘵𝘦𝘴 𝘢𝘴𝘪 𝘥𝘦 𝘸𝘦𝘯𝘰𝘴 𝘤𝘰𝘮𝘰 𝘺𝘰? 𝘑𝘈 𝘯𝘰 𝘭𝘦 𝘴𝘢𝘣𝘦𝘯 𝘱𝘪𝘣𝘦 𝘯𝘰 𝘭𝘦 𝘴𝘢𝘣𝘦𝘯
</p>

<video width="400" controls autoplay loop>

<source src="video/drogitas1.mp4" type="video/mp4">

Tu navegador no soporta videos.

</video>

`;

}

else if(codigo === "EMPANADAS"){

contenido.innerHTML = `

<h2>
𝙎𝙚𝙘𝙧𝙚𝙩𝙤 𝙙𝙚𝙨𝙗𝙡𝙤𝙦𝙪𝙚𝙖𝙙𝙤: 𝙰𝚖𝚘𝚜 𝚙𝚘𝚛 𝚞𝚗 𝚙𝚊𝚗𝚌𝚒𝚝𝚘 𝚍𝚎𝚕 𝚌𝚎𝚗𝚝𝚛𝚘?
</h2>

<p>
𝚆𝚑𝚊𝚗 𝚌𝚑𝚒𝚗𝚒𝚗 𝚌𝚑𝚒𝚗 𝚌𝚑𝚊𝚗 𝚌𝚑𝚞,𝚌𝚑𝚒𝚗 𝚌𝚑𝚒𝚗 𝚌𝚑𝚎 𝚠𝚑𝚒𝚗 𝚌𝚑𝚒𝚗 𝚌𝚑𝚞
</p>

<video width="400" controls autoplay loop>

<source src="video/empanadas1.mp4" type="video/mp4">

Tu navegador no soporta videos.

</video>

`;

}

else if(codigo === "FORNAI"){

contenido.innerHTML = `
<article class="recuerdo-fornai">
<span class="recuerdo-fornai__etiqueta">✦ EVENTOS JUNTOS ✦</span>
<h2 class="recuerdo-fornai__titulo">
𝙎𝙚𝙘𝙧𝙚𝙩𝙤 𝙙𝙚𝙨𝙗𝙡𝙤𝙦𝙪𝙚𝙖𝙙o: La mejor compañia en los eventos
</h2>

<p class="recuerdo-fornai__mensaje">
Que decir?, si por mi fuera jugaria todos los eventos contigo hahaha pero compartir la experiencia de jugar contigo ya lo es todo
</p>

<div class="contenedor-video">

    <video width="400" controls autoplay loop>
        <source src="video/fornai1.mp4" type="video/mp4">
    </video>

    <img src="imagenes/fornai1.png" class="img-arriba">
    <img src="imagenes/fornai2.png" class="img-abajo">
    <img src="imagenes/fornai3.png" class="img-izquierda">
    <img src="imagenes/fornai4.png" class="img-derecha">

</div>
</article>

`;

const imagen = document.getElementById("imagenFornai");

// Desaparece después de 30 segundos
setTimeout(() => {
    if (imagen) imagen.style.display = "none";
}, 30000);

}


else if(codigo === "PACMAN"){


contenido.innerHTML = `

<h2>
𝙎𝙚𝙘𝙧𝙚𝙩𝙤 𝙙𝙚𝙨𝙗𝙡𝙤𝙦𝙪𝙚𝙖𝙙𝙤: 𝙃𝙤𝙡𝙖... ¿𝙎𝙖𝙗í𝙖𝙨 𝙦𝙪𝙚 𝙚𝙡 𝙥𝙧𝙞𝙢𝙚𝙧 𝙋𝙖𝙘-𝙈𝙖𝙣 𝙨𝙚 𝙡𝙡𝙖𝙢𝙖𝙗𝙖 𝙋𝙪𝙘𝙠-𝙈𝙖𝙣?
</h2>

<p>
𝙰𝚑𝚘𝚛𝚊 𝚝𝚎 𝚝𝚘𝚌𝚊 𝚙𝚊𝚜𝚊𝚛 𝚖𝚒𝚗𝚒𝚖𝚘, 𝚖𝚒𝚗𝚒𝚖𝚘 𝚊𝚕 𝚗𝚒𝚟𝚎𝚕 𝟸 (𝙰𝚟𝚒𝚜𝚘 𝚍𝚎 𝚙𝚛𝚒𝚟𝚊𝚌𝚒𝚍𝚊𝚍 𝚎𝚕 𝚓𝚞𝚎𝚐𝚘 𝚗𝚘 𝚏𝚞𝚎 𝚑𝚎𝚌𝚑𝚘 𝚌𝚘𝚗 𝚖𝚊𝚗𝚘𝚜 𝚓𝚎𝚛𝚒𝚌𝚊𝚕𝚕𝚊𝚜 𝚘𝚜𝚎𝚊 𝚖𝚞𝚊, 𝚜𝚒 𝚗𝚘 𝚚𝚞𝚎 𝚖𝚎 𝚕𝚘 𝚛𝚘𝚋𝚊 𝚍𝚎 𝚞𝚗 𝚙𝚊𝚒𝚜𝚊𝚗𝚘 𝚚𝚞𝚎 𝚕𝚘 𝚜𝚞𝚋𝚒𝚘 𝚊 𝙶𝚒𝚝𝚑𝚞𝚋 𝙷𝙰𝙷𝙰𝙷𝙰)
</p>

`;


let pacmanFrame = document.getElementById("pacmanFrame");

if(pacmanFrame && !pacmanFrame.hasAttribute("src")){
    pacmanFrame.onload = function(){
        pacmanFrame.focus();
    };

    pacmanFrame.src = pacmanFrame.dataset.src;
} else if(pacmanFrame) {
    pacmanFrame.focus();
}

document.getElementById("pacmanPopup").style.display="block";


}

else{


let probabilidad = Math.random();


if(probabilidad < 0.15){ 
// 15% de probabilidad


let susto = document.getElementById("screamer");

let sonido = document.getElementById("sonidoScreamer");


susto.style.display="flex";


sonido.play();



setTimeout(()=>{


susto.style.display="none";


},3000);



contenido.innerHTML = `

<p>
𝙴𝚜𝚝𝚊 𝚖𝚊𝚕, 𝚎𝚜𝚝𝚊 𝚖𝚊𝚕 𝚎𝚗 𝚊𝚕𝚐𝚘𝚘𝚘𝚘𝚘 ¿𝚂𝚎𝚐𝚞𝚛𝚘 𝚚𝚞𝚎 𝚎𝚜𝚎 𝚎𝚛𝚊 𝚎𝚕 𝚌ó𝚍𝚒𝚐𝚘?
</p>
<img src="imagenes/miedo.jpeg"
     class="imagen-miedo"
     onclick="reproducirMiedo()">
`
;



}

else{


contenido.innerHTML = `


<p>
Código incorrecto

</p>


`;

}


}


// ESTA PARTE VA AFUERA

function cerrarPacman(){

let ventana = document.getElementById("pacmanPopup");

ventana.style.display = "none";

}

}

function pedirCodigoPoema(){

    const codigo = prompt("Para poder ingresar es necesario escribir el codigo:");

    if(codigo === null) return;

    const codigoIngresado = codigo.trim();

    if(codigoIngresado === "2403"){
        abrirPoema();
        return;
    }

    if(codigoIngresado === "1907"){
        abrirCalendarioGary();
        return;
    }

    alert("Codigo incorrecto");

}

let hojaActualGary = 0;

function abrirCalendarioGary(){
    const calendario = document.getElementById("calendarioGary");
    const hojas = document.querySelectorAll("#hojasCalendarioGary img");
    const indicador = document.getElementById("indicadorCalendarioGary");
    const musica = document.getElementById("musica");
    const musicaGary = document.getElementById("musicaGary");

    if(!calendario || !hojas.length) return;

    hojaActualGary = 0;
    hojas.forEach(function(hoja, indice){
        hoja.classList.remove("arrancada");
        hoja.style.zIndex = hojas.length - indice;
    });
    indicador.textContent = "Hoja 1 de " + hojas.length + " · haz clic para arrancarla";
    calendario.hidden = false;

    if(musica) musica.pause();
    if(musicaGary){
        musicaGary.currentTime = 0;
        musicaGary.play().catch(function(){});
    }
}

function cerrarCalendarioGary(){
    const calendario = document.getElementById("calendarioGary");
    const musica = document.getElementById("musica");
    const musicaGary = document.getElementById("musicaGary");

    if(calendario) calendario.hidden = true;
    if(musicaGary){
        musicaGary.pause();
        musicaGary.currentTime = 0;
    }
    if(musica) musica.play().catch(function(){});
}

document.addEventListener("click", function(evento){
    const libro = evento.target.closest("#hojasCalendarioGary");
    if(!libro || evento.target.tagName !== "IMG") return;

    const hojas = libro.querySelectorAll("img");
    const indicador = document.getElementById("indicadorCalendarioGary");
    const hoja = hojas[hojaActualGary];
    if(!hoja) return;

    hoja.classList.add("arrancada");
    hojaActualGary += 1;
    if(hojaActualGary < hojas.length){
        indicador.textContent = "Hoja " + (hojaActualGary + 1) + " de " + hojas.length + " · haz clic para arrancarla";
        return;
    }

    indicador.textContent = "Calendario terminado";
    window.setTimeout(cerrarCalendarioGary, 700);
});

function abrirPoema(){

let poema = document.getElementById("poema");

poema.style.display="flex";


let musica = document.getElementById("musicaPoema");

if(musica){

musica.play();

}

}



function cerrarPoema(){

let poema = document.getElementById("poema");

poema.style.display="none";


let musica = document.getElementById("musicaPoema");

if(musica){

musica.pause();

musica.currentTime=0;

}

}

function cerrarPacman(){

    const pacmanPopup = document.getElementById("pacmanPopup");
    const pacmanFrame = document.getElementById("pacmanFrame");

    pacmanPopup.style.display="none";

    if(pacmanFrame){
        pacmanFrame.removeAttribute("src");
    }

}

function abrirPoemaEspecial(){

    const especial = document.getElementById("poemaEspecial");

    if(!especial) return;

    especial.style.display="flex";


    const musica = document.getElementById("musica");
    const musicaEspecial = document.getElementById("musicaEspecial");


    if(musica){
        musica.pause();
    }

    if(musicaEspecial){
        musicaEspecial.currentTime=0;
        musicaEspecial.play();
    }

}

function cerrarPoemaEspecial(){

    const especial = document.getElementById("poemaEspecial");

    if(especial){
        especial.style.display="none";
    }


    const musica = document.getElementById("musica");
    const musicaEspecial = document.getElementById("musicaEspecial");


    if(musicaEspecial){
        musicaEspecial.pause();
        musicaEspecial.currentTime=0;
    }

    if(musica){
        musica.play();
    }

}

function abrirVideoPoema(){

    let popup = document.getElementById("videoPoema");

    let video = document.getElementById("videoEspecial");

    popup.style.display = "flex";

    video.currentTime = 0;

    video.play();

}

function cerrarVideoPoema(){

    const popup = document.getElementById("videoPoema");
    const video = document.getElementById("videoEspecial");

    video.pause();
    video.currentTime = 0;

    popup.style.display = "none";

}
window.addEventListener("load", function () {

    const popup = document.getElementById("anuncioVideo");
    const video = document.getElementById("videoAnuncio");

    if (!popup || !video) return;

    popup.style.display = "flex";

    video.currentTime = 0;

    video.play().catch(() => {});

    video.onended = function () {

        popup.style.display = "none";

        video.currentTime = 0;

    };

});

function cerrarAnuncio(){

    let popup = document.getElementById("anuncioVideo");
    let video = document.getElementById("videoAnuncio");

    if(video){
        video.pause();
        video.currentTime = 0;
    }

    if(popup){
        popup.style.display = "none";
    }

}

function cerrarAviso(){

    document.getElementById("avisoGaleria").style.display = "none";

    document.getElementById("contenidoPagina").style.filter = "blur(0px)";

    document.getElementById("contenidoPagina").style.pointerEvents = "auto";

}

// ---------------- BURBUJAS DE VIDEO ----------------
// Se inicia tanto antes como después de que termine de cargar el documento.
function iniciarBurbujasVideo(){

    if (document.querySelector(".burbuja-video")) return;

    const opciones = [
        { icono: "Imagenes/icono1.png", video: "video/perro.mp4", etiqueta: "Abrir video de perro" },
        { icono: "Imagenes/icono2.png", video: "video/mapache.mp4", etiqueta: "Abrir video de mapache" }
    ];

    const burbuja = document.createElement("button");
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

    const botonCerrar = document.createElement("button");
    botonCerrar.type = "button";
    botonCerrar.className = "cerrar-video-burbuja";
    botonCerrar.setAttribute("aria-label", "Cerrar video");
    botonCerrar.textContent = "×";

    const video = document.createElement("video");
    video.className = "reproductor-burbuja";
    video.controls = true;
    video.playsInline = true;

    caja.append(botonCerrar, video);
    popup.appendChild(caja);
    document.body.append(burbuja, popup);

    let opcionActual;
    let temporizadorAparicion;
    let temporizadorOcultar;

    const aleatorio = (minimo, maximo) =>
        Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;

    function programarSiguiente(){
        window.clearTimeout(temporizadorAparicion);
        temporizadorAparicion = window.setTimeout(mostrarBurbuja, aleatorio(35000, 90000));
    }

    function mostrarBurbuja(){
        if (document.hidden || popup.classList.contains("activa")){
            programarSiguiente();
            return;
        }

        opcionActual = opciones[aleatorio(0, opciones.length - 1)];
        imagen.src = opcionActual.icono;
        burbuja.setAttribute("aria-label", opcionActual.etiqueta);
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
        if (!opcionActual) return;
        window.clearTimeout(temporizadorOcultar);
        burbuja.classList.remove("activa");
        video.src = opcionActual.video;
        popup.classList.add("activa");
        video.play().catch(function(){});
    });

    botonCerrar.addEventListener("click", cerrarPopup);
    video.addEventListener("ended", cerrarPopup);

    popup.addEventListener("click", function(evento){
        if (evento.target === popup) cerrarPopup();
    });

    document.addEventListener("keydown", function(evento){
        if (evento.key === "Escape" && popup.classList.contains("activa")) cerrarPopup();
    });

    temporizadorAparicion = window.setTimeout(mostrarBurbuja, aleatorio(6000, 12000));

}

if (false && document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", iniciarBurbujasVideo);
} else {
    // Las burbujas se cargan desde burbujas.js para aislarlas del resto del sitio.
}

function reproducirMiedo(){

    const audio = document.getElementById("audioMiedo");

    audio.currentTime = 0;

    audio.play();

}

function abrirVideoSaludo(){

    let popup = document.getElementById("popupSaludo");

    let video = document.getElementById("videoSaludo");

    popup.style.display = "flex";

    video.currentTime = 0;

    video.play();

}

function cerrarVideoSaludo(){

    let popup = document.getElementById("popupSaludo");

    let video = document.getElementById("videoSaludo");

    video.pause();

    video.currentTime = 0;

    popup.style.display = "none";

}
