import type { Quiz } from '../tipos.js';

export const quizHTML: Quiz = {
  categoria: 'HTML',
  icono: '🌐',
  color: '#e34c26',
  preguntas: [
    {
      enunciado: '¿Qué significa la sigla HTML?',
      opciones: [
        'HyperText Markup Language',
        'HyperText Markdown Language',
        'HighText Machine Language',
        'HyperTool Multi Language',
      ],
      respuestaCorrecta: 0,
    },
    {
      enunciado: '¿Cuál es la etiqueta correcta para el encabezado más importante en HTML?',
      opciones: ['<h6>', '<heading>', '<h1>', '<head>'],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Qué atributo se usa para especificar la URL de destino en un enlace?',
      opciones: ['src', 'href', 'link', 'url'],
      respuestaCorrecta: 1,
    },
    {
      enunciado: '¿Cuál etiqueta se utiliza para insertar una imagen en HTML?',
      opciones: ['<picture>', '<img>', '<image>', '<src>'],
      respuestaCorrecta: 1,
    },
    {
      enunciado: '¿Qué etiqueta define una lista no ordenada?',
      opciones: ['<ol>', '<li>', '<list>', '<ul>'],
      respuestaCorrecta: 3,
    },
    {
      enunciado: '¿Cuál es el atributo correcto para hacer que un campo de texto sea obligatorio en HTML5?',
      opciones: ['validate', 'mandatory', 'required', 'obligatorio'],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Qué etiqueta HTML se usa para crear una tabla?',
      opciones: ['<grid>', '<tbl>', '<tabla>', '<table>'],
      respuestaCorrecta: 3,
    },
    {
      enunciado: '¿Cuál es la etiqueta para crear un párrafo en HTML?',
      opciones: ['<para>', '<paragraph>', '<p>', '<pg>'],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Qué elemento HTML define el área visible del navegador?',
      opciones: ['<main>', '<body>', '<section>', '<view>'],
      respuestaCorrecta: 1,
    },
    {
      enunciado: '¿Cuál atributo de la etiqueta <meta> define la codificación de caracteres?',
      opciones: ['lang', 'charset', 'encoding', 'type'],
      respuestaCorrecta: 1,
    },
  ],
};
