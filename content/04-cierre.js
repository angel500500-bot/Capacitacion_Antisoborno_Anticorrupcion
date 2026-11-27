"use strict";
/* ============================================================
   SECCIÓN 4 · CIERRE  (pantallas 23 y 24 · PPT diapositivas 23 y 24)
   La finalización se registra automáticamente en el LMS al cumplir
   las condiciones (js/progress.js).
   Botón «Descargar mi certificado»: abre el certificado que genera
   Chamilo (URL en js/config.js → COURSE.certUrl). Se habilita al
   completar el curso.
   ============================================================ */
SLIDES.push(

/* ---------- 23 · Normas y material de consulta (PPT 23) · sincronizado ---------- */
{ id: "23", menu: "cierre", tema: "Normas y material de consulta", title: "Normas y material de consulta",
  narr: [{ k: "23-normas", t: "Para mayor información, pueden consultarse el Código Penal, las disposiciones sobre corrupción en el ámbito privado, la Ley número treinta mil cuatrocientos veinticuatro y sus modificatorias, así como su reglamento. Esta capacitación resume pautas preventivas y no reemplaza la revisión de las normas vigentes ni de los procedimientos internos aplicables." }],
  render: function (s) {
    var r = [["scale", "Código Penal peruano: delitos de corrupción y cohecho, según corresponda.", "el código penal"],
      ["scroll", "Decreto Legislativo N.° 1385: incorpora delitos de corrupción en el ámbito privado.", "las disposiciones sobre corrupción"],
      ["law", "Ley N.° 30424 y modificatorias, incluida la Ley N.° 31740.", "la ley número"],
      ["file", "Reglamento de la Ley N.° 30424: D.S. N.° 002-2019-JUS y modificatorias.", "así como su reglamento"]];
    return head(s, "El compromiso interno se complementa con la legislación peruana aplicable.") + '<div class="grid reflist">' + r.map(function (x) { return '<div class="reslink"' + G(0, x[2]) + '><span class="ic cc">' + cic(x[0], 30) + "</span><span>" + x[1] + "</span></div>"; }).join("") + "</div>";
  }
},

/* ---------- 24 · ¡Capacitación completada! (PPT 24) ----------
   Chamilo registra la fecha de finalización al completarse el SCORM; la constancia
   conserva la fecha en que se generó (las descargas posteriores no la cambian). */
{ id: "24", menu: "cierre", tema: "Capacitación completada", title: "¡Capacitación completada!", last: true, cardClass: "hero endcard",
  narr: [{ k: "24-cierre", t: "Has completado la capacitación de Antisoborno y Anticorrupción. Recuerda: actuar con honestidad, respetar los procedimientos y comunicar oportunamente los riesgos protege a las personas y a la empresa. Gracias por participar." }],
  render: function (s) {
    return '<div class="endbox"><span class="endic sq">' + cic("check", 84) + '</span><h1 class="t sq">¡Capacitación completada!</h1><div class="tbar sq"></div>' +
      '<p class="sub sq">La integridad se demuestra en cada decisión.</p><p class="sub2 sq">Gracias por participar.</p>' +
      '<button type="button" class="startbtn sq" data-cert disabled><span class="pi">' + svg("file", 18) + '</span><span>Descargar mi certificado</span></button>' +
      '<small class="endnote" data-certnote></small></div>';
  },
  wire: function (sc) {
    $("[data-cert]", sc).addEventListener("click", function () {
      if (this.disabled) return;
      saveNow(); // asegura que Chamilo ya tenga registrada la finalización
      window.open(certUrl(), "_blank");
    });
  },
  enter: function (sc) { paintCert(sc); },
  afterNarr: function (sc) { paintCert(sc); }
}

);

/** URL de «Mis certificados» de Chamilo. Detecta la carpeta de instalación
 *  a partir de la ruta del SCORM (…/courses/CODIGO/scorm/…). */
function certUrl() {
  if (COURSE.certUrl) return COURSE.certUrl;
  var p = location.pathname, m = p.match(/^(.*?)\/(?:app\/)?courses\//);
  return location.protocol + "//" + location.host + (m ? m[1] : "") + "/main/gradebook/my_certificates.php";
}
/** Botón de certificado:
 *  CON restricciones → se habilita solo al completar el curso.
 *  SIN restricciones → siempre habilitado (versión de prueba). */
function paintCert(sc) {
  sc = sc || scenes[SLIDES.length - 1]; if (!sc) return;
  var ok = !RESTRICT || completed || courseCompleteMet();
  $("[data-cert]", sc).disabled = !ok;
  $("[data-certnote]", sc).textContent = ok ? "Se abrirá en una pestaña nueva." :
    (RESTRICT ? "Disponible al completar todas las pantallas y escuchar este audio." : "");
}
/** Se llama cuando se registra la finalización en el LMS (js/progress.js). */
function onCourseComplete() { paintCert(); }
