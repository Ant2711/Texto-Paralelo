document.body.classList.add('font-sans', 'text-11px', 'leading-1.5');// Función para mostrar sección y ocultar las demás
function showSection(id) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => {
    section.classList.add('hidden');
    section.classList.remove('active');
  });

  const target = document.getElementById(id);
  if (target) {
    target.classList.remove('hidden');
    target.classList.add('active');
  }

  // Scroll a top para comodidad
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Toggle ejercicio oculto/visible
function toggleExercises(id) {
  const div = document.getElementById(id);
  if (div.style.display === 'none' || div.style.display === '') {
    div.style.display = 'block';
  } else {
    div.style.display = 'none';
  }
}

// Inicializa particles.js y muestra la carátula al cargar
document.addEventListener('DOMContentLoaded', function() {
  showSection('caratula');

  particlesJS('particles-js', {
    "particles": {
      "number": {
        "value": 80,
        "density": {
          "enable": true,
          "value_area": 700
        }
      },
      "color": {
        "value": ["#6dd5ed", "#2193b0", "#fbc02d"]
      },
      "shape": {
        "type": "circle"
      },
      "opacity": {
        "value": 0.5,
        "random": true
      },
      "size": {
        "value": 3,
        "random": true
      },
      "move": {
        "enable": true,
        "speed": 2,
        "direction": "none",
        "random": true,
        "straight": false,
        "out_mode": "out"
      }
    },
    "interactivity": {
      "events": {
        "onhover": {
          "enable": true,
          "mode": "repulse"
        },
        "onclick": {
          "enable": true,
          "mode": "push"
        }
      },
      "modes": {
        "repulse": {
          "distance": 100
        },
        "push": {
          "particles_nb": 4
        }
      }
    },
    "retina_detect": true
  });
});

// Activa o desactiva el modo noche
function toggleMode() {
  const body = document.body;
  const isNightMode = body.classList.toggle('dark-mode');

  const modeToggleBtn = document.getElementById('modeToggleBtn');
  
  if (isNightMode) {
    body.classList.replace('from-[#f5f7fa]', 'from-night-bg-start');
    body.classList.replace('to-[#c3cfe2]', 'to-night-bg-end');
    body.classList.replace('text-gray-800', 'text-night-text');
    if (modeToggleBtn) modeToggleBtn.textContent = "Modo Día";

    document.querySelectorAll('.section').forEach(section => {
      section.classList.replace('bg-white/90', 'bg-night-section-bg');
    });
    document.querySelectorAll('.tema-box').forEach(box => {
      box.classList.replace('bg-tema-box-bg', 'bg-night-tema-box-bg');
    });
    document.querySelectorAll('.glosario-title').forEach(title => {
      title.classList.replace('text-glosario-title', 'text-night-title');
    });
    document.querySelectorAll('.caratula-title').forEach(title => {
      title.classList.replace('text-caratula-title', 'text-night-title');
    });
    document.querySelectorAll('.tema-box-border').forEach(border => {
      border.classList.replace('text-tema-box-border', 'text-night-h2');
    });
  } else {
    body.classList.replace('from-night-bg-start', 'from-[#f5f7fa]');
    body.classList.replace('to-night-bg-end', 'to-[#c3cfe2]');
    body.classList.replace('text-night-text', 'text-gray-800');
    if (modeToggleBtn) modeToggleBtn.textContent = "Modo Noche";

    document.querySelectorAll('.section').forEach(section => {
      section.classList.replace('bg-night-section-bg', 'bg-white/90');
    });
    document.querySelectorAll('.tema-box').forEach(box => {
      box.classList.replace('bg-night-tema-box-bg', 'bg-tema-box-bg');
    });
    document.querySelectorAll('.glosario-title').forEach(title => {
      title.classList.replace('text-night-title', 'text-glosario-title');
    });
    document.querySelectorAll('.caratula-title').forEach(title => {
      title.classList.replace('text-night-title', 'text-caratula-title');
    });
    document.querySelectorAll('.tema-box-border').forEach(border => {
      border.classList.replace('text-night-h2', 'text-tema-box-border');
    });
  }
}


// Efecto ripple en botones
document.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', function (e) {
    // Si el botón ya tiene un ripple, no creamos otro
    if (this.querySelector('.ripple')) return;

    const circle = document.createElement('span');
    circle.classList.add('ripple');
    this.appendChild(circle);

    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    circle.style.width = circle.style.height = size + 'px';

    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    circle.style.left = x + 'px';
    circle.style.top = y + 'px';

    circle.addEventListener('animationend', () => circle.remove());
  });
});
// Función para alternar entre modo claro y modo oscuro
function toggleDarkMode() {
  const isDarkMode = document.documentElement.classList.toggle('dark');

  if (isDarkMode) {
    // Modo oscuro
    document.body.classList.replace('bg-white', 'bg-dark-mode-bg');
    document.body.classList.add('text-night-body'); // <--- NUEVA LÍNEA para el texto general
    document.querySelectorAll('.section').forEach(section => {
      section.classList.replace('bg-white/90', 'bg-night-section-bg');
    });
    document.querySelectorAll('.tema-box').forEach(box => {
      box.classList.replace('bg-tema-box-bg', 'bg-night-tema-box-bg');
    });
    document.querySelectorAll('.glosario-title').forEach(title => {
      title.classList.replace('text-glosario-title', 'text-night-title');
    });
    document.querySelectorAll('.caratula-title').forEach(title => {
      title.classList.replace('text-caratula-title', 'text-night-title');
    });
    document.querySelectorAll('.tema-box-border').forEach(border => {
      border.classList.replace('text-tema-box-border', 'text-night-h2');
    });
    document.querySelectorAll('.tema-card-title').forEach(title => {
      title.classList.replace('text-tema-box-border', 'text-night-title');
    });
  } else {
    // Modo claro
    document.body.classList.replace('bg-dark-mode-bg', 'bg-white');
    document.body.classList.remove('text-night-body'); // <--- NUEVA LÍNEA para el texto general
    document.querySelectorAll('.section').forEach(section => {
      section.classList.replace('bg-night-section-bg', 'bg-white/90');
    });
    document.querySelectorAll('.tema-box').forEach(box => {
      box.classList.replace('bg-night-tema-box-bg', 'bg-tema-box-bg');
    });
    document.querySelectorAll('.glosario-title').forEach(title => {
      title.classList.replace('text-night-title', 'text-glosario-title');
    });
    document.querySelectorAll('.caratula-title').forEach(title => {
      title.classList.replace('text-night-title', 'text-caratula-title');
    });
    document.querySelectorAll('.tema-box-border').forEach(border => {
      border.classList.replace('text-night-h2', 'text-tema-box-border');
    });
    document.querySelectorAll('.tema-card-title').forEach(title => {
      title.classList.replace('text-night-title', 'text-tema-box-border');
    });
  }
}