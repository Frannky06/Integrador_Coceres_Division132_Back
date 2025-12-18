// mostrar.js — placeholder para la vista principal
console.log('mostrar.js cargado');

document.addEventListener('DOMContentLoaded', ()=>{
  const cont = document.getElementById('contenedor-productos');
  if(cont && cont.children.length === 0){
    // No sobreescribir si el servidor ya renderizó productos
    const note = document.createElement('p');
    note.textContent = 'Script cliente activo.';
    note.style.color = '#374151';
    cont.appendChild(note);
  }
});