(function(){
  'use strict';

  function iniciar(){
    if (document.getElementById('sunflowerGarden')) return;

    const garden=document.createElement('div');
    garden.id='sunflowerGarden';
    garden.setAttribute('aria-label','Girasoles sorpresa');

    const popup=document.createElement('section');
    popup.className='her-popup';
    popup.hidden=true;
    popup.innerHTML='<div class="her-card" role="dialog" aria-modal="true" aria-label="Imagen especial"><div class="her-sunflower-border" aria-hidden="true"><img src="Imagenes/flores/girasol7.png" alt=""><img src="Imagenes/flores/girasol8.png" alt=""><img src="Imagenes/flores/girasol12.png" alt=""><img src="Imagenes/flores/girasol13.png" alt=""><img src="Imagenes/flores/girasol7.png" alt=""><img src="Imagenes/flores/girasol8.png" alt=""><img src="Imagenes/flores/girasol12.png" alt=""><img src="Imagenes/flores/girasol13.png" alt=""><img src="Imagenes/flores/girasol12.png" alt=""><img src="Imagenes/flores/girasol13.png" alt=""><img src="Imagenes/flores/girasol7.png" alt=""><img src="Imagenes/flores/girasol8.png" alt=""></div><button class="her-close" type="button" aria-label="Cerrar">×</button><img src="Imagenes/her.jpg" alt="Imagen especial"></div>';

    document.body.append(garden,popup);
    const images=['Imagenes/flores/girasol7.png','Imagenes/flores/girasol8.png','Imagenes/flores/girasol12.png','Imagenes/flores/girasol13.png'];
    let active=0;

    function closePopup(){ popup.hidden=true; }
    popup.querySelector('.her-close').addEventListener('click',closePopup);
    popup.addEventListener('click',event=>{if(event.target===popup)closePopup();});

    function addSunflower(){
      if (document.hidden || active>=50) return;
      const flower=document.createElement('button');
      const image=document.createElement('img');
      flower.type='button';
      flower.className='sunflower-pop';
      flower.setAttribute('aria-label','Reventar girasol');
      flower.style.left=`${Math.floor(Math.random()*88)+2}vw`;
      flower.style.top=`${Math.floor(Math.random()*78)+10}vh`;
      image.src=images[Math.floor(Math.random()*images.length)];
      image.alt='';
      flower.append(image);
      garden.append(flower);
      active++;

      const remove=()=>{if(!flower.isConnected)return;flower.remove();active--;};
      flower.addEventListener('click',()=>{
        flower.classList.add('popped');
        if(Math.random()<.05) popup.hidden=false;
        window.setTimeout(remove,420);
      },{once:true});
    }

    window.setTimeout(addSunflower,700);
    window.setInterval(addSunflower,1300);
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',iniciar);
  else iniciar();
})();
