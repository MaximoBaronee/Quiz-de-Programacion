import type { NombreCategoria } from './tipos.js';
import {
  iniciarQuiz,
  obtenerPreguntaActual,
  seleccionarRespuesta,
  obtenerRespuestaSeleccionada,
  hayRespuestaSeleccionada,
  avanzarPregunta,
  obtenerResultado,
  reiniciarQuiz,
  obtenerNumeroPreguntaActual,
  quizEstaFinalizado,
  esUltimaPregunta,
  obtenerQuizActual,
  TOTAL_PREGUNTAS,
} from './logica/motorDeQuiz.js';
import {
  renderizarPantallaInicio,
  renderizarPantallaQuiz,
  renderizarPantallaResultado,
  actualizarVisualizacionOpciones,
} from './ui/renderizador.js';

// Muestra la pantalla de inicio con las categorías disponibles
function mostrarPantallaInicio(): void {
  renderizarPantallaInicio(alSeleccionarCategoria);
}

// Se ejecuta al elegir una categoría: inicia el quiz y muestra la primera pregunta
function alSeleccionarCategoria(categoria: NombreCategoria): void {
  iniciarQuiz(categoria);
  mostrarPreguntaActual();
}

// Renderiza la pregunta actual con su estado de respuesta
function mostrarPreguntaActual(): void {
  const pregunta = obtenerPreguntaActual();
  const quizActual = obtenerQuizActual();

  if (!pregunta || !quizActual) {
    console.error('No se pudo obtener la pregunta o el quiz actual');
    return;
  }

  renderizarPantallaQuiz(
    pregunta,
    obtenerNumeroPreguntaActual(),
    TOTAL_PREGUNTAS,
    quizActual.categoria,
    obtenerRespuestaSeleccionada(),
    esUltimaPregunta(),
    alSeleccionarOpcion,
    alPresionarAvanzar,
  );
}

// Registra la opción elegida y actualiza la UI
function alSeleccionarOpcion(indiceOpcion: number): void {
  seleccionarRespuesta(indiceOpcion);
  actualizarVisualizacionOpciones(indiceOpcion);
}

// Avanza a la siguiente pregunta o muestra el resultado si era la última
function alPresionarAvanzar(): void {
  if (!hayRespuestaSeleccionada()) return;

  const eraUltimaPregunta = esUltimaPregunta();
  avanzarPregunta();

  if (eraUltimaPregunta || quizEstaFinalizado()) {
    mostrarPantallaResultado();
  } else {
    mostrarPreguntaActual();
  }
}

// Muestra la pantalla de resultado con el puntaje obtenido
function mostrarPantallaResultado(): void {
  const resultado = obtenerResultado();
  const quizActual = obtenerQuizActual();

  if (!quizActual) return;

  renderizarPantallaResultado(resultado, quizActual.categoria, alVolverAlInicio);
}

// Reinicia el quiz y vuelve al menú principal
function alVolverAlInicio(): void {
  reiniciarQuiz();
  mostrarPantallaInicio();
}

// Punto de entrada: arranca la aplicación cuando el DOM está listo
document.addEventListener('DOMContentLoaded', () => {
  mostrarPantallaInicio();
});
