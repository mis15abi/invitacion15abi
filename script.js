document.addEventListener('DOMContentLoaded', () => {
  crearPetalos();
  iniciarContador();
});

function abrirSobre() {
  const videoFondo = document.getElementById('video-fondo');
  if (videoFondo) videoFondo.play().catch(() => {});
  const sobre = document.querySelector('.contenedor-sobre');
  const pantalla = document.getElementById('pantalla-superpuesta');
  const musica = document.getElementById('musica');

  musica.play().catch(e => console.log("Audio bloqueado o no cargado: " + e));

  sobre.classList.add('sobre-abierto');

  setTimeout(() => {
    pantalla.style.opacity = '0';
    
    setTimeout(() => {
      pantalla.style.visibility = 'hidden';
    }, 1000);
    
  }, 1500); 
}

function copiarAlias() {
  const modal = document.getElementById('modal-alias');
  navigator.clipboard.writeText("abi.15.mp").then(() => {
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
  });
}

function cerrarModal() {
  const modal = document.getElementById('modal-alias');
  modal.classList.add('hidden');
  modal.style.display = 'none';
}

function confirmarAsistencia() {
  const telefono = "5493624709453"; 
  const texto = `¡Hola! Confirmo mi asistencia a la Fiesta de 15 de Abi.`;
  
  const url = `https://wa.me/${telefono}?text=${encodeURIComponent(texto)}`;
  window.open(url, '_blank');
}

/* =========================================
                  CONTADOR
========================================= */
function iniciarContador() {
  const fechaFiesta = new Date('2027-01-23T21:30:00').getTime();

  function actualizar() {
    const ahora = new Date().getTime();
    const diferencia = fechaFiesta - ahora;

    if (diferencia <= 0) {
      clearInterval(intervalo);
      document.getElementById('temporizador').innerHTML = '<p>¡Llegó el gran día!</p>';
      return;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    document.getElementById('dias').textContent = String(dias).padStart(2, '0');
    document.getElementById('horas').textContent = String(horas).padStart(2, '0');
    document.getElementById('minutos').textContent = String(minutos).padStart(2, '0');
    document.getElementById('segundos').textContent = String(segundos).padStart(2, '0');
  }

  actualizar();
  const intervalo = setInterval(actualizar, 1000);
}

/* =========================================
   LOGICA PARA LOS PETALOS 
========================================= */
function crearPetalos() {
  const contenedor = document.getElementById('petalos-container');
  const cantidadPetalos = 25;

  for (let i = 0; i < cantidadPetalos; i++) {
    const petalo = document.createElement('div');
    petalo.classList.add('petalo');

    const left = Math.random() * 100;
    const size = Math.random() * 15 + 10;
    const delayCaida = Math.random() * 10;
    const duracionCaida = Math.random() * 8 + 7;
    const delayBalanceo = Math.random() * 5;
    const duracionBalanceo = Math.random() * 3 + 3;

    petalo.style.left = `${left}vw`;
    petalo.style.width = `${size}px`;
    petalo.style.height = `${size * 0.95}px`;
    
    petalo.style.animationDuration = `${duracionCaida}s, ${duracionBalanceo}s`;
    petalo.style.animationDelay = `${delayCaida}s, ${delayBalanceo}s`;

    contenedor.appendChild(petalo);
  }
}