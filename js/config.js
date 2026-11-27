"use strict";
/* ============================================================
   CONFIGURACIÓN GENERAL DEL CURSO
   Este es el único archivo que normalmente se edita para ajustar
   el comportamiento general (restricciones, canales, colores).
   ============================================================ */

/* RESTRICT = true  → versión CON restricciones (navegación secuencial,
 *                     audio completo obligatorio).
 * RESTRICT = false → versión SIN restricciones (revisión libre).
 * El script de empaquetado (tools/build.py) cambia este valor. */
var RESTRICT = false;

var COURSE = {
  titulo: "Política de Antisoborno y Anticorrupción",
  /* Enlace del botón «Descargar mi certificado» (pantalla 26).
   * Vacío = se detecta automáticamente la ruta de Chamilo y se abre
   *         <chamilo>/main/gradebook/my_certificates.php («Mis certificados»).
   * Para usar otra página, escribe aquí la URL completa. */
  certUrl: ""
};

/* Carpeta donde se colocan los audios grabados (nombre = clave + .mp3).
 * Si un audio no existe, se usa la voz del sistema con el mismo guion. */
var AUDIO_DIR = "assets/audio/";

/* Colores por sección del menú */
var TH = {
  inicio:   { c: "#4B5C78", s: "#EEF2F8" },
  politica: { c: "#0B41CD", s: "#E9EEFB" },
  casos:    { c: "#5A3E96", s: "#EFEAF7" },
  cierre:   { c: "#0F7C8C", s: "#E3F3F5" }
};

/* Secciones del menú superior y de la tabla de contenido */
var MENU = [
  { key: "inicio",   full: "Inicio", abbr: "Inicio" },
  { key: "politica", full: "Política de Antisoborno y Anticorrupción", abbr: "Política" },
  { key: "casos",    full: "Casos", abbr: "Casos" },
  { key: "cierre",   full: "Cierre", abbr: "Cierre" }
];

/* Lista de pantallas: la llenan los archivos de content/ en orden. */
var SLIDES = [];
