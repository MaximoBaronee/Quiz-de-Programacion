import type { Quiz } from '../tipos.js';

export const quizPython: Quiz = {
  categoria: 'Python',
  icono: '🐍',
  color: '#3776ab',
  preguntas: [
    {
      enunciado: '¿Cómo se imprime texto en la consola en Python?',
      opciones: ['console.log()', 'echo()', 'print()', 'write()'],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Cuál es la forma correcta de definir una función en Python?',
      opciones: ['function miFuncion():', 'def miFuncion():', 'func miFuncion():', 'define miFuncion():'],
      respuestaCorrecta: 1,
    },
    {
      enunciado: '¿Qué tipo de datos es [1, 2, 3] en Python?',
      opciones: ['tuple', 'set', 'dict', 'list'],
      respuestaCorrecta: 3,
    },
    {
      enunciado: '¿Cuál es el operador de exponenciación en Python?',
      opciones: ['^', '**', 'pow()', '^^'],
      respuestaCorrecta: 1,
    },
    {
      enunciado: '¿Cómo se obtiene la longitud de una lista en Python?',
      opciones: ['lista.length', 'size(lista)', 'len(lista)', 'lista.size()'],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Cómo se hereda de una clase en Python?',
      opciones: [
        'class Hijo(Padre):',
        'class Hijo extends Padre:',
        'class Hijo inherits Padre:',
        'class Hijo -> Padre:',
      ],
      respuestaCorrecta: 0,
    },
    {
      enunciado: '¿Cuál es la forma correcta de escribir un comentario en Python?',
      opciones: ['// comentario', '/* comentario */', '# comentario', '-- comentario'],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Qué método agrega un elemento al final de una lista en Python?',
      opciones: ['lista.add()', 'lista.insert()', 'lista.push()', 'lista.append()'],
      respuestaCorrecta: 3,
    },
    {
      enunciado: '¿Qué estructura de datos almacena pares clave-valor en Python?',
      opciones: ['list', 'tuple', 'dict', 'set'],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Cuál es la forma correcta de importar un módulo en Python?',
      opciones: ['require("modulo")', '#include modulo', 'using modulo', 'import modulo'],
      respuestaCorrecta: 3,
    },
  ],
};
