// Asegurar que al cargar la página se inicie desde arriba
window.addEventListener("load", () => {
  window.scrollTo(0, 0);
});

// Fondo con estrellas y cometas
const starsContainer = document.querySelector('.stars');
for (let i = 0; i < 130; i++) {
  const star = document.createElement('div');
  star.classList.add('star');
  star.style.top = Math.random() * 100 + '%';
  star.style.left = Math.random() * 100 + '%';
  star.style.animationDelay = Math.random() * 5 + 's';
  starsContainer.appendChild(star);
}

// Cometas suaves
function createShootingStar() {
  const comet = document.createElement('div');
  comet.classList.add('shooting-star');
  comet.style.top = Math.random() * window.innerHeight + 'px';
  comet.style.left = Math.random() * window.innerWidth + 'px';
  document.body.appendChild(comet);
  setTimeout(() => comet.remove(), 2000);
}
setInterval(createShootingStar, 8000);

const btn = document.getElementById('btnConoceme');
const intro = document.getElementById('intro');
const main = document.getElementById('main');

btn.addEventListener('click', () => {
  const burst = document.createElement('div');
  burst.classList.add('burst');
  document.body.appendChild(burst);
  setTimeout(() => burst.remove(), 1200);

  // Cambios de color
  document.body.style.background = 'black';
  document.body.style.color = 'white';
  intro.style.display = 'none';
  main.classList.remove('hidden');

  // Al aparecer la sección principal, sube al inicio
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Estilo del efecto de partículas
const style = document.createElement('style');
style.innerHTML = `
  .shooting-star {
    position: absolute;
    width: 150px;
    height: 2px;
    background: linear-gradient(270deg, white, rgba(255,255,255,0));
    border-radius: 50%;
    opacity: 0.8;
    transform: rotate(45deg);
    animation: shoot 2s linear;
  }

  @keyframes shoot {
    from { transform: translate(-200px, -200px) rotate(45deg); opacity: 1; }
    to { transform: translate(800px, 800px) rotate(45deg); opacity: 0; }
  }

  .burst {
    position: fixed;
    top: 50%;
    left: 50%;
    width: 4px;
    height: 4px;
    background: white;
    border-radius: 50%;
    box-shadow: 0 0 6px white;
    animation: burstAnim 1.2s ease-out forwards;
  }

  @keyframes burstAnim {
    0% { transform: scale(1) translate(-50%, -50%); opacity: 1; }
    100% { transform: scale(100) translate(-50%, -50%); opacity: 0; }
  }
`;
document.head.appendChild(style);

//Crear hadas flotantes mágicas
const mainSection = document.querySelector('.main');
const fairies = [];

for (let i = 0; i < 8; i++) {
  const fairy = document.createElement('div');
  fairy.classList.add('fairy');
  fairy.style.top = `${Math.random() * 100}%`;
  fairy.style.left = `${Math.random() * 100}%`;
  mainSection.appendChild(fairy);
  fairies.push(fairy);
}

// Movimiento animado de hadas
function moveFairies() {
  fairies.forEach(fairy => {
    fairy.style.transition = 'transform 10s ease-in-out';
    fairy.style.transform = `translate(${Math.random() * 60 - 30}px, ${Math.random() * 60 - 30}px)`;
  });
}
setInterval(moveFairies, 8000);

//Líneas doradas suaves conectando hadas cercanas
function createFairyConnections() {
  document.querySelectorAll('.fairy-line').forEach(line => line.remove());

  for (let i = 0; i < fairies.length; i++) {
    for (let j = i + 1; j < fairies.length; j++) {
      const f1 = fairies[i].getBoundingClientRect();
      const f2 = fairies[j].getBoundingClientRect();

      const dx = f2.left - f1.left;
      const dy = f2.top - f1.top;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 250) {
        const line = document.createElement('div');
        line.classList.add('fairy-line');
        line.style.width = `${dist}px`;
        line.style.top = `${f1.top + 4}px`;
        line.style.left = `${f1.left + 4}px`;
        line.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
        document.body.appendChild(line);
      }
    }
  }
}
setInterval(createFairyConnections, 3000);
