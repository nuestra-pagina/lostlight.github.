// Variables globales para almacenar las selecciones del jugador
let personajeSeleccionado = null;
let escenarioSeleccionado = null;

/**
 * Función principal para seleccionar personajes o escenarios
 * @param {string} tipo - "personaje" o "escenario"
 * @param {number} id - ID del elemento seleccionado
 */
function seleccionar(tipo, id) {
  // Obtener todos los elementos del tipo seleccionado
  let elementos = document.querySelectorAll("." + tipo);
  
  // Remover la clase 'seleccionado' de todos los elementos
  elementos.forEach(el => el.classList.remove("seleccionado"));

  // Agregar la clase 'seleccionado' al elemento elegido
  let elegido = elementos[id - 1];
  elegido.classList.add("seleccionado");

  // Guardar la selección según el tipo
  if (tipo === "personaje") {
    personajeSeleccionado = {
      id: id,
      nombre: "Kimg",
      tipo: "Campesino"
    };
  } else {
    const nombresEscenarios = [
      "Bosque Encantado",
      "Bosque Místico",
      "Cueva Oscura Nivel 1",
      "Cueva Oscura Nivel 2",
      "Cueva Oscura Nivel 3",
      "Cueva Oscura Final"
    ];
    
    escenarioSeleccionado = {
      id: id,
      nombre: nombresEscenarios[id - 1]
    };
  }

  // Actualizar el mensaje de resultado
  actualizarResultado();
  
  // Agregar efecto de sonido (opcional - descomenta si tienes audio)
  // reproducirSonido('seleccion');
}

/**
 * Actualiza el mensaje de resultado según las selecciones
 */
function actualizarResultado() {
  let resultado = document.getElementById("resultado");
  
  if (personajeSeleccionado && escenarioSeleccionado) {
    resultado.innerHTML = `
      ¡Perfecto! 🎉<br>
      <span style="color: #00e756;">${personajeSeleccionado.nombre}</span> 
      explorará 
      <span style="color: #ffe600;">${escenarioSeleccionado.nombre}</span>
      <br>
      <button onclick="iniciarAventura()" style="margin-top: 10px; padding: 10px 20px; font-size: 16px; cursor: pointer; background: #00e756; border: none; border-radius: 5px; font-weight: bold;">
        ¡Comenzar Aventura!
      </button>
    `;
  } else if (personajeSeleccionado) {
    resultado.innerHTML = `
      Has elegido a <span style="color: #00e756;">${personajeSeleccionado.nombre}</span>. 
      <br>Ahora selecciona un escenario para comenzar tu aventura.
    `;
  } else if (escenarioSeleccionado) {
    resultado.innerHTML = `
      Has elegido <span style="color: #ffe600;">${escenarioSeleccionado.nombre}</span>. 
      <br>Ahora selecciona un personaje para comenzar.
    `;
  } else {
    resultado.textContent = "Selecciona un personaje y un escenario para comenzar";
  }
}

/**
 * Inicia la aventura con las selecciones realizadas
 */
function iniciarAventura() {
  if (personajeSeleccionado && escenarioSeleccionado) {
    alert(`🎮 ¡La aventura comienza!\n\n${personajeSeleccionado.nombre} se adentra en ${escenarioSeleccionado.nombre} en busca de la luz perdida...\n\n¡Que la suerte te acompañe, héroe!`);
    
    // Aquí puedes agregar la lógica para iniciar el juego
    // Por ejemplo: window.location.href = 'juego.html';
    console.log("Aventura iniciada con:", {
      personaje: personajeSeleccionado,
      escenario: escenarioSeleccionado
    });
  }
}

/**
 * Reinicia todas las selecciones
 */
function reiniciar() {
  personajeSeleccionado = null;
  escenarioSeleccionado = null;
  
  // Remover todas las selecciones visuales
  document.querySelectorAll('.seleccionado').forEach(el => {
    el.classList.remove('seleccionado');
  });
  
  actualizarResultado();
}

/**
 * Función opcional para reproducir sonidos
 */
function reproducirSonido(tipo) {
  // Implementa esta función si quieres agregar efectos de sonido
  const sonidos = {
    seleccion: 'audio/seleccion.mp3',
    inicio: 'audio/inicio.mp3'
  };
  
  if (sonidos[tipo]) {
    let audio = new Audio(sonidos[tipo]);
    audio.volume = 0.3;
    audio.play().catch(e => console.log('Audio no disponible'));
  }
}

// Event listeners que se ejecutan cuando la página carga
document.addEventListener('DOMContentLoaded', function() {
  console.log('🎮 Lost Light cargado correctamente');
  actualizarResultado();
  
  // Agregar animación de entrada a los elementos
  const elementos = document.querySelectorAll('.personaje, .escenario');
  elementos.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    setTimeout(() => {
      el.style.transition = 'all 0.5s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, index * 100);
  });
});