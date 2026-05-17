import type { NombreCategoria, Pregunta, ResultadoQuiz } from '../tipos.js';
import { catalogoDeQuizzes, categoriasDisponibles } from '../datos/indice.js';

// Obtiene el contenedor principal de la aplicación
function obtenerContenedorPrincipal(): HTMLElement {
  const contenedor = document.getElementById('app');
  if (!contenedor) throw new Error('No se encontró el elemento #app en el DOM');
  return contenedor;
}

// Limpia el contenedor de forma segura, sin usar innerHTML
function limpiarContenedor(): void {
  const contenedor = obtenerContenedorPrincipal();
  while (contenedor.firstChild) {
    contenedor.removeChild(contenedor.firstChild);
  }
}

// Crea un elemento con clases y texto de forma segura (sin innerHTML)
function crearElemento<K extends keyof HTMLElementTagNameMap>(
  etiqueta: K,
  clases?: string[],
  texto?: string,
): HTMLElementTagNameMap[K] {
  const elemento = document.createElement(etiqueta);

  if (clases && clases.length > 0) {
    elemento.classList.add(...clases);
  }

  if (texto !== undefined) {
    // Usamos textContent en lugar de innerHTML para evitar inyecciones (RS04)
    elemento.textContent = texto;
  }

  return elemento;
}

// Pantalla 1: inicio con selección de categoría
export function renderizarPantallaInicio(
  alSeleccionarCategoria: (categoria: NombreCategoria) => void,
): void {
  limpiarContenedor();
  const contenedor = obtenerContenedorPrincipal();

  const encabezado = crearElemento('header', ['encabezado']);
  const titulo = crearElemento('h1', ['titulo-principal'], '🧠 Quiz de Programación');
  const descripcion = crearElemento('p', ['descripcion'], 'Ponete a prueba con preguntas sobre las tecnologías más usadas en el mundo de la programación. Elegí una categoría y respondé 10 preguntas para ver tu puntaje.');
  encabezado.appendChild(titulo);
  encabezado.appendChild(descripcion);

  const seccionCategorias = crearElemento('section', ['seccion-categorias']);
  const tituloCategorias = crearElemento('h2', ['titulo-categorias'], 'Elegí una categoría');
  seccionCategorias.appendChild(tituloCategorias);

  const gridCategorias = crearElemento('div', ['grid-categorias']);

  for (const nombreCategoria of categoriasDisponibles) {
    const datosQuiz = catalogoDeQuizzes[nombreCategoria];
    const tarjeta = crearTarjetaCategoria(
      nombreCategoria,
      datosQuiz.icono,
      datosQuiz.color,
      alSeleccionarCategoria,
    );
    gridCategorias.appendChild(tarjeta);
  }

  seccionCategorias.appendChild(gridCategorias);
  contenedor.appendChild(encabezado);
  contenedor.appendChild(seccionCategorias);
}

// Construye una tarjeta de categoría con su ícono y color
function crearTarjetaCategoria(
  categoria: NombreCategoria,
  icono: string,
  color: string,
  alHacerClick: (categoria: NombreCategoria) => void,
): HTMLButtonElement {
  const tarjeta = crearElemento('button', ['tarjeta-categoria']);
  tarjeta.style.setProperty('--color-categoria', color);

  const iconoElemento = crearElemento('span', ['icono-categoria'], icono);
  const nombreElemento = crearElemento('span', ['nombre-categoria'], categoria);
  const cantidadElemento = crearElemento('span', ['cantidad-preguntas'], '10 preguntas');

  tarjeta.appendChild(iconoElemento);
  tarjeta.appendChild(nombreElemento);
  tarjeta.appendChild(cantidadElemento);

  tarjeta.addEventListener('click', () => {
    alHacerClick(categoria);
  });

  return tarjeta;
}

// Pantalla 2: pregunta actual con opciones y barra de progreso
export function renderizarPantallaQuiz(
  pregunta: Pregunta,
  numeroPregunta: number,
  totalPreguntas: number,
  categoriaActual: string,
  respuestaPrevia: number | null,
  esUltima: boolean,
  alSeleccionarOpcion: (indice: number) => void,
  alAvanzar: () => void,
): void {
  limpiarContenedor();
  const contenedor = obtenerContenedorPrincipal();

  const barraProgreso = crearBarraDeProgreso(numeroPregunta, totalPreguntas, categoriaActual);
  contenedor.appendChild(barraProgreso);

  const tarjetaPregunta = crearElemento('div', ['tarjeta-pregunta']);
  const textoPregunta = crearElemento('p', ['enunciado-pregunta'], pregunta.enunciado);
  tarjetaPregunta.appendChild(textoPregunta);

  const listaOpciones = crearElemento('div', ['lista-opciones']);
  pregunta.opciones.forEach((textoOpcion, indice) => {
    const botonOpcion = crearBotonOpcion(textoOpcion, indice, respuestaPrevia, alSeleccionarOpcion);
    listaOpciones.appendChild(botonOpcion);
  });
  tarjetaPregunta.appendChild(listaOpciones);

  const textoBoton = esUltima ? '✓ Ver resultado' : 'Siguiente →';
  const botonAvanzar = crearElemento('button', ['boton-avanzar'], textoBoton);
  botonAvanzar.disabled = respuestaPrevia === null;
  botonAvanzar.addEventListener('click', () => {
    alAvanzar();
  });

  tarjetaPregunta.appendChild(botonAvanzar);
  contenedor.appendChild(tarjetaPregunta);
}

// Construye la barra de progreso con el porcentaje completado
function crearBarraDeProgreso(actual: number, total: number, categoria: string): HTMLElement {
  const contenedorProgreso = crearElemento('div', ['contenedor-progreso']);

  const infoProgreso = crearElemento('div', ['info-progreso']);
  const textoCategoria = crearElemento('span', ['texto-categoria'], `📘 ${categoria}`);
  const textoPregunta = crearElemento('span', ['texto-progreso'], `Pregunta ${actual} de ${total}`);
  infoProgreso.appendChild(textoCategoria);
  infoProgreso.appendChild(textoPregunta);

  const barraExterior = crearElemento('div', ['barra-exterior']);
  const barraInterior = crearElemento('div', ['barra-interior']);
  barraInterior.style.width = `${(actual / total) * 100}%`;
  barraExterior.appendChild(barraInterior);

  contenedorProgreso.appendChild(infoProgreso);
  contenedorProgreso.appendChild(barraExterior);

  return contenedorProgreso;
}

// Construye un botón de opción marcando el seleccionado previamente
function crearBotonOpcion(
  texto: string,
  indice: number,
  respuestaSeleccionada: number | null,
  alHacerClick: (indice: number) => void,
): HTMLButtonElement {
  const boton = crearElemento('button', ['opcion-respuesta'], texto);

  if (respuestaSeleccionada === indice) {
    boton.classList.add('seleccionada');
  }

  boton.addEventListener('click', () => {
    alHacerClick(indice);
  });

  return boton;
}

// Actualiza el estado visual de las opciones al seleccionar una
export function actualizarVisualizacionOpciones(indiceSeleccionado: number): void {
  const todasLasOpciones = document.querySelectorAll<HTMLButtonElement>('.opcion-respuesta');

  todasLasOpciones.forEach((boton, indice) => {
    if (indice === indiceSeleccionado) {
      boton.classList.add('seleccionada');
    } else {
      boton.classList.remove('seleccionada');
    }
  });

  const botonAvanzar = document.querySelector<HTMLButtonElement>('.boton-avanzar');
  if (botonAvanzar) {
    botonAvanzar.disabled = false;
  }
}

// Pantalla 3: resultado final con puntaje y mensaje de desempeño
export function renderizarPantallaResultado(
  resultado: ResultadoQuiz,
  categoria: string,
  alVolverAlInicio: () => void,
): void {
  limpiarContenedor();
  const contenedor = obtenerContenedorPrincipal();

  const tarjetaResultado = crearElemento('div', ['tarjeta-resultado', `resultado-${resultado.nivelDesempeno}`]);

  const iconosNivel: Record<ResultadoQuiz['nivelDesempeno'], string> = {
    excelente: '🏆',
    bueno: '🎉',
    regular: '📚',
    'necesita-practicar': '💪',
  };

  const iconoResultado = crearElemento('div', ['icono-resultado'], iconosNivel[resultado.nivelDesempeno]);
  const tituloResultado = crearElemento('h2', ['titulo-resultado'], '¡Quiz finalizado!');
  const categoriaElemento = crearElemento('p', ['categoria-resultado'], `Categoría: ${categoria}`);

  // Puntaje visual: número grande con el total
  const contenedorPuntaje = crearElemento('div', ['contenedor-puntaje']);
  const numeroPuntaje = crearElemento('span', ['numero-puntaje'], `${resultado.puntaje}`);
  const separador = crearElemento('span', ['separador-puntaje'], '/');
  const totalPuntaje = crearElemento('span', ['total-puntaje'], `${resultado.totalPreguntas}`);
  contenedorPuntaje.appendChild(numeroPuntaje);
  contenedorPuntaje.appendChild(separador);
  contenedorPuntaje.appendChild(totalPuntaje);

  const textoCorrectas = crearElemento(
    'p',
    ['texto-correctas'],
    `Respondiste correctamente ${resultado.totalCorrectas} de ${resultado.totalPreguntas} preguntas`,
  );
  const mensajeDesempeno = crearElemento('p', ['mensaje-desempeno'], resultado.mensaje);

  const contenedorBotones = crearElemento('div', ['contenedor-botones']);
  const botonReiniciar = crearElemento('button', ['boton-reiniciar'], '🔄 Volver al inicio');
  botonReiniciar.addEventListener('click', () => {
    alVolverAlInicio();
  });
  contenedorBotones.appendChild(botonReiniciar);

  tarjetaResultado.appendChild(iconoResultado);
  tarjetaResultado.appendChild(tituloResultado);
  tarjetaResultado.appendChild(categoriaElemento);
  tarjetaResultado.appendChild(contenedorPuntaje);
  tarjetaResultado.appendChild(textoCorrectas);
  tarjetaResultado.appendChild(mensajeDesempeno);
  tarjetaResultado.appendChild(contenedorBotones);

  contenedor.appendChild(tarjetaResultado);
}
