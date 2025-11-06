function crearPetalos() {
  const petalos = document.getElementById('petalos');
  for (let i = 0; i < 12; i++) {
    const angle = (i * 30);
    const petalo = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    petalo.setAttribute("cx", "110");
    petalo.setAttribute("cy", "60");
    petalo.setAttribute("rx", "18");
    petalo.setAttribute("ry", "38");
    petalo.setAttribute("fill", "none");
    petalo.setAttribute("stroke", "url(#petalNeon)");
    petalo.setAttribute("stroke-width", "4");
    petalo.setAttribute("opacity", "0");
    petalo.setAttribute("transform", `rotate(${angle} 110 110)`);
    petalo.setAttribute("filter", "url(#glow)");
    petalo.setAttribute("id", "petalo" + i);
    petalos.appendChild(petalo);
  }
}
crearPetalos();

// Mostrar girasol con animación progresiva
document.getElementById('btnMostrarGirasol').onclick = async function() {
  document.getElementById('inicio').classList.add('hidden');
  document.getElementById('girasolContainer').classList.remove('hidden');
  // Animar pétalos uno a uno
  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      document.getElementById('petalo' + i).setAttribute('opacity', '1');
    }, i * 180);
  }
  // Centro y núcleo después de los pétalos
  setTimeout(() => {
    document.getElementById('centro').setAttribute('opacity', '1');
  }, 12 * 180 + 300);
  setTimeout(() => {
    document.getElementById('nucleo').setAttribute('opacity', '1');
  }, 12 * 180 + 900);
  // Mostrar botón siguiente después de todo
  setTimeout(() => {
    document.getElementById('btnSiguiente').classList.remove('hidden');
  }, 12 * 180 + 1500);
};

// Mostrar corazón y mensaje final
document.getElementById('btnSiguiente').onclick = function() {
  document.getElementById('girasolContainer').classList.add('hidden');
  document.getElementById('corazonContainer').classList.remove('hidden');
  // Animar corazón
  setTimeout(() => {
    document.getElementById('corazonPath').setAttribute('opacity', '1');
  }, 300);
  // Mensaje final
  setTimeout(() => {
    document.getElementById('mensajeFinal').style.opacity = 1;
  }, 1200);
};