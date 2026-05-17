// Tipos e interfaces del sistema Quiz

export interface Pregunta {
  enunciado: string;
  opciones: string[];
  respuestaCorrecta: number;
}

export interface Quiz {
  categoria: string;
  icono: string;
  color: string;
  preguntas: Pregunta[];
}

export type NombreCategoria = 'HTML' | 'CSS' | 'JavaScript' | 'Python';

export interface EstadoQuiz {
  categoriaSeleccionada: NombreCategoria | null;
  preguntaActual: number;
  respuestasSeleccionadas: (number | null)[];
  totalCorrectas: number;
  quizFinalizado: boolean;
}

export interface ResultadoQuiz {
  totalCorrectas: number;
  totalPreguntas: number;
  puntaje: number;
  mensaje: string;
  nivelDesempeno: 'excelente' | 'bueno' | 'regular' | 'necesita-practicar';
}
