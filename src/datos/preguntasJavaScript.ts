import type { Quiz } from '../tipos.js';

export const quizJavaScript: Quiz = {
  categoria: 'JavaScript',
  icono: '⚡',
  color: '#f7df1e',
  preguntas: [
    {
      enunciado: '¿Cuál es la forma correcta de declarar una variable que no puede reasignarse?',
      opciones: ['var', 'let', 'const', 'static'],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Qué método de array crea un nuevo array aplicando una función a cada elemento?',
      opciones: ['filter()', 'forEach()', 'map()', 'reduce()'],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Cuál es el resultado de typeof null en JavaScript?',
      opciones: ['null', 'undefined', 'object', 'boolean'],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Qué operador compara valor Y tipo en JavaScript?',
      opciones: ['==', '===', '!=', '=>'],
      respuestaCorrecta: 1,
    },
    {
      enunciado: '¿Cómo se accede al primer elemento de un array llamado "lista"?',
      opciones: ['lista.first()', 'lista[1]', 'lista[0]', 'lista.get(0)'],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Qué método agrega un elemento al final de un array?',
      opciones: ['push()', 'add()', 'append()', 'insert()'],
      respuestaCorrecta: 0,
    },
    {
      enunciado: '¿Qué es una función flecha (arrow function) en JavaScript?',
      opciones: [
        'Una función que apunta a otra función',
        'Una sintaxis abreviada para escribir funciones',
        'Una función que solo se ejecuta una vez',
        'Una función sin parámetros',
      ],
      respuestaCorrecta: 1,
    },
    {
      enunciado: '¿Qué método del DOM selecciona un elemento por su ID?',
      opciones: [
        'document.querySelector()',
        'document.getElement()',
        'document.getElementById()',
        'document.findById()',
      ],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Qué bloque se usa para capturar errores en JavaScript?',
      opciones: ['catch', 'error', 'handle', 'rescue'],
      respuestaCorrecta: 0,
    },
    {
      enunciado: '¿Cuál es la forma correcta de crear una promesa en JavaScript?',
      opciones: [
        'new Promise((resolve, reject) => {})',
        'Promise.create(() => {})',
        'async new Promise()',
        'Promise(() => {})',
      ],
      respuestaCorrecta: 0,
    },
  ],
};
