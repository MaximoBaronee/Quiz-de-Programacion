import type { NombreCategoria, Quiz } from '../tipos.js';
import { quizHTML } from './preguntasHTML.js';
import { quizCSS } from './preguntasCSS.js';
import { quizJavaScript } from './preguntasJavaScript.js';
import { quizPython } from './preguntasPython.js';

// Catálogo de todos los quizzes disponibles
export const catalogoDeQuizzes: Record<NombreCategoria, Quiz> = {
  HTML: quizHTML,
  CSS: quizCSS,
  JavaScript: quizJavaScript,
  Python: quizPython,
};

// Lista de categorías para mostrar en el menú
export const categoriasDisponibles: NombreCategoria[] = ['HTML', 'CSS', 'JavaScript', 'Python'];
