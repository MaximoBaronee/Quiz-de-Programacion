import type { Quiz } from '../tipos.js';

export const quizCSS: Quiz = {
  categoria: 'CSS',
  icono: '🎨',
  color: '#264de4',
  preguntas: [
    {
      enunciado: '¿Qué significa CSS?',
      opciones: [
        'Computer Style Sheets',
        'Cascading Style Sheets',
        'Creative Style Syntax',
        'Colorful Style System',
      ],
      respuestaCorrecta: 1,
    },
    {
      enunciado: '¿Cuál propiedad CSS se usa para cambiar el color de texto?',
      opciones: ['text-color', 'font-color', 'color', 'foreground'],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Cómo se selecciona un elemento con la clase "menu" en CSS?',
      opciones: ['#menu', '.menu', 'menu', '*menu'],
      respuestaCorrecta: 1,
    },
    {
      enunciado: '¿Qué propiedad CSS controla el tamaño de la fuente?',
      opciones: ['text-size', 'font-style', 'font-size', 'text-style'],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Cuál es el valor de display que convierte un elemento en contenedor flex?',
      opciones: ['flex-container', 'flex', 'flexbox', 'display-flex'],
      respuestaCorrecta: 1,
    },
    {
      enunciado: '¿Qué propiedad CSS agrega espacio dentro de un elemento, entre el contenido y el borde?',
      opciones: ['margin', 'spacing', 'padding', 'border-spacing'],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Cuál pseudo-clase CSS se aplica cuando el cursor está sobre un elemento?',
      opciones: [':focus', ':active', ':hover', ':over'],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Qué propiedad se usa para hacer que un elemento sea completamente transparente?',
      opciones: ['visibility: none', 'display: none', 'opacity: 0', 'transparent: true'],
      respuestaCorrecta: 2,
    },
    {
      enunciado: '¿Cuál propiedad de Flexbox alinea los elementos a lo largo del eje principal?',
      opciones: ['align-items', 'justify-content', 'flex-align', 'flex-justify'],
      respuestaCorrecta: 1,
    },
    {
      enunciado: '¿Qué unidad CSS es relativa al tamaño de fuente del elemento raíz?',
      opciones: ['em', 'px', 'rem', 'vh'],
      respuestaCorrecta: 2,
    },
  ],
};
