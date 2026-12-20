// Datos editables para cada artista y producto.
const WHATSAPP_NUMBER = 'PENDIENTE_NUMERO_COMERCIAL'; // Formato internacional, solo dígitos. Ejemplo: 5215512345678
const EVENT_LOCATION_URL = ''; // Agrega aquí el enlace de ubicación cuando esté confirmado.
const EVENT_DATE = ''; // Agrega fecha y año confirmados. No se ha publicado una fecha aquí.
const INSTAGRAM_URL = 'https://instagram.com/byamorart';
const artists = [
 {id:'nsqk',name:'NSQK',eyebrow:'UNIVERSO 01 · FAN COLLECTION',theme:'nsqk',decor:'✳ ★ ✦',description:'Gráfica urbana para llevar tu música favorita contigo.',products:[
  {name:'Bandana',price:200,description:'',image:'amora-catalogo-ref.jpeg',alt:'Imagen de referencia de catálogo AMORA; fotografía definitiva de bandana pendiente.'},
  {name:'Camisa',price:320,description:'',image:'amora-catalogo-ref.jpeg',alt:'Imagen de referencia de catálogo AMORA; fotografía definitiva de camisa pendiente.'},
  {name:'Calendario NSQK',price:40,category:'Calendarios',description:'',image:'calendario-nsqk.jpeg',alt:'Calendario NSQK 2027 con portada azul y calendario mensual.'}]},
 {id:'mon-laferte',name:'Mon Laferte',eyebrow:'UNIVERSO 02 · COLECCIÓN',theme:'mon',decor:'♡ ✹ ♡',description:'Una colección en preparación, creada con mucho cariño.',products:[{placeholder:true},{placeholder:true},{placeholder:true}]}
];
const collections=document.querySelector('#artist-collections');
artists.forEach(artist=>{const section=document.createElement('section');section.className=`artist ${artist.theme}`;section.id=`coleccion-${artist.id}`;section.innerHTML=`<div class="artist-heading"><div><span>${artist.eyebrow}</span><h3>${artist.name}</h3><p>${artist.description}</p></div><div class="artist-decor" aria-hidden="true">${artist.decor}</div></div><div class="products"></div>`;const grid=section.querySelector('.products');artist.products.forEach(product=>{const card=document.createElement('article');card.className='product-card';if(product.placeholder){card.classList.add('placeholder-card');card.innerHTML='<div class="product-placeholder"><span>♡</span><b>PRODUCTO EN PREPARACIÓN</b></div><div class="product-info"><h4>Próximamente</h4><p>Estamos preparando esta colección con mucho amor.</p><span class="price">Detalles por anunciar</span></div>';}
else{const message=encodeURIComponent(`Hola AMORA, quiero consultar el producto: ${product.name} de la colección ${artist.name}.`);const wa=/^\d+$/.test(WHATSAPP_NUMBER)?`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`:`https://wa.me/?text=${message}`;card.innerHTML=`<div class="product-image ${product.category?'calendar-image':''}"><img src="${product.image}" alt="${product.alt}"><span>${product.category||'IMAGEN PROVISIONAL'}</span><b>♡</b></div><div class="product-info"><h4>${product.name}</h4>${product.description?`<p>${product.description}</p>`:''}<strong class="price">$${product.price} MXN</strong><a class="consult-button" href="${wa}" target="_blank" rel="noreferrer">Consultar producto ↗</a></div>`;}grid.append(card);});collections.append(section);});
document.querySelectorAll('.whatsapp-link').forEach(link=>{link.href=/^\d+$/.test(WHATSAPP_NUMBER)?`https://wa.me/${WHATSAPP_NUMBER}`:'https://wa.me/';});const location=document.querySelector('#event-location');if(EVENT_LOCATION_URL)location.href=EVENT_LOCATION_URL;else location.addEventListener('click',e=>{e.preventDefault();});document.querySelector('.event-date').textContent=EVENT_DATE?`Fecha: ${EVENT_DATE}`:'Fecha: pendiente de confirmar';
const menuButton=document.querySelector('.menu');const nav=document.querySelector('nav');menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰'}));

// Contacto: los datos comerciales permanecen configurables y no se inventan.
document.querySelectorAll('.whatsapp-link').forEach(link=>{
 if(/^\d+$/.test(WHATSAPP_NUMBER)){link.href=`https://wa.me/${WHATSAPP_NUMBER}`;}
 else{link.href='#contacto';link.addEventListener('click',event=>{event.preventDefault();window.alert('WhatsApp está pendiente de configuración. Escríbenos por Instagram @byamorart.');});}
});
document.querySelectorAll('a[href="#contacto"]').forEach(link=>{if(link.classList.contains('social'))link.href=INSTAGRAM_URL;});
