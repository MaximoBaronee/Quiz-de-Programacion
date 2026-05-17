import type { NombreCategoria, EstadoQuiz, ResultadoQuiz, Pregunta, Quiz } from '../tipos.js';
import { catalogoDeQuizzes } from '../datos/indice.js';

export const TOTAL_PREGUNTAS = 10;

// Estado inicial limpio para cada quiz nuevo
function crearEstadoInicial(): EstadoQuiz {
  return {
    categoriaSeleccionada: null,
    preguntaActual: 0,
    respuestasSeleccionadas: new Array(TOTAL_PREGUNTAS).fill(null),
    totalCorrectas: 0,
    quizFinalizado: false,
  };
}

let estadoActual: EstadoQuiz = crearEstadoInicial();
let quizActual: Quiz | null = null;

// Inicia un quiz cargando las preguntas de la categoría elegida (RF01)
export function iniciarQuiz(categoria: NombreCategoria): void {
  quizActual = catalogoDeQuizzes[categoria];
  estadoActual = {
    ...crearEstadoInicial(),
    categoriaSeleccionada: categoria,
  };
}

// Devuelve la pregunta en la posición actual (RF03)
export function obtenerPreguntaActual(): Pregunta | null {
  if (!quizActual) return null;
  return quizActual.preguntas[estadoActual.preguntaActual] ?? null;
}

// Registra la opción elegida por el usuario (RF04)
export function seleccionarRespuesta(indiceOpcion: number): void {
  estadoActual.respuestasSeleccionadas[estadoActual.preguntaActual] = indiceOpcion;
}

// Devuelve el índice de la respuesta elegida en la pregunta actual
export function obtenerRespuestaSeleccionada(): number | null {
  return estadoActual.respuestasSeleccionadas[estadoActual.preguntaActual];
}

// Verifica si ya se eligió una respuesta en la pregunta actual
export function hayRespuestaSeleccionada(): boolean {
  return estadoActual.respuestasSeleccionadas[estadoActual.preguntaActual] !== null;
}

// Avanza a la siguiente pregunta; devuelve false si era la última (RF05)
export function avanzarPregunta(): boolean {
  if (!hayRespuestaSeleccionada()) return false;

  if (estadoActual.preguntaActual < TOTAL_PREGUNTAS - 1) {
    estadoActual.preguntaActual++;
    return true;
  }

  finalizarQuiz();
  return false;
}

// Cuenta las respuestas correctas y marca el quiz como finalizado (RF06)
function finalizarQuiz(): void {
  if (!quizActual) return;

  let cantidadCorrectas = 0;

  for (let i = 0; i < TOTAL_PREGUNTAS; i++) {
    const respuestaUsuario = estadoActual.respuestasSeleccionadas[i];
    const respuestaCorrecta = quizActual.preguntas[i].respuestaCorrecta;

    if (respuestaUsuario === respuestaCorrecta) {
      cantidadCorrectas++;
    }
  }

  estadoActual.totalCorrectas = cantidadCorrectas;
  estadoActual.quizFinalizado = true;
}

// Genera el mensaje según el puntaje obtenido (RF07)
function obtenerMensajeDesempeno(
  puntaje: number,
): { mensaje: string; nivel: ResultadoQuiz['nivelDesempeno'] } {
  if (puntaje >= 9) {
    return { mensaje: '¡Excelente! Dominás el tema.', nivel: 'excelente' };
  } else if (puntaje >= 7) {
    return { mensaje: '¡Buen trabajo! Seguí practicando.', nivel: 'bueno' };
  } else if (puntaje >= 5) {
    return { mensaje: 'No está mal, pero podés mejorar.', nivel: 'regular' };
  } else {
    return { mensaje: 'Necesitás practicar más. ¡No te rindas!', nivel: 'necesita-practicar' };
  }
}

// Construye y devuelve el resultado completo del quiz (RF07)
export function obtenerResultado(): ResultadoQuiz {
  const puntaje = estadoActual.totalCorrectas;
  const { mensaje, nivel } = obtenerMensajeDesempeno(puntaje);

  return {
    totalCorrectas: estadoActual.totalCorrectas,
    totalPreguntas: TOTAL_PREGUNTAS,
    puntaje,
    mensaje,
    nivelDesempeno: nivel,
  };
}

// Reinicia el estado para volver al menú principal (RF08)
export function reiniciarQuiz(): void {
  estadoActual = crearEstadoInicial();
  quizActual = null;
}

// Número de pregunta actual en base 1 (para mostrar al usuario)
export function obtenerNumeroPreguntaActual(): number {
  return estadoActual.preguntaActual + 1;
}

export function quizEstaFinalizado(): boolean {
  return estadoActual.quizFinalizado;
}

export function esUltimaPregunta(): boolean {
  return estadoActual.preguntaActual === TOTAL_PREGUNTAS - 1;
}

export function obtenerQuizActual(): Quiz | null {
  return quizActual;
}
