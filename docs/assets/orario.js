/* Orario: mostra "Oggi" e "Domani" in fondo alla home.
   Per cambiarlo basta modificare le righe qui sotto: ogni giorno è una lista
   di ["ora", "materia"]. Giorni: 1 lunedì, 2 martedì, 3 mercoledì, 4 giovedì,
   5 venerdì, 6 sabato, 0 domenica. Se tutti i giorni sono vuoti il blocco
   resta nascosto. Si aggiorna da solo ogni giorno (usa la data del telefono). */
(function () {
  var ORARIO = {
    1: [],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
    0: []
  };

  var box = document.getElementById('orario');
  if (!box) return;
  var any = Object.keys(ORARIO).some(function (k) { return ORARIO[k].length; });
  if (!any) return;

  var giorni = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  var mesi = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function day(label, d) {
    var lessons = ORARIO[d.getDay()] || [];
    var rows = lessons.length
      ? lessons.map(function (l) { return '<li><span class="t">' + esc(l[0]) + '</span><span class="m">' + esc(l[1]) + '</span></li>'; }).join('')
      : '<li class="none"><span class="m">Nessuna lezione</span></li>';
    return '<h3 class="day"><span>' + label + '</span><small>' + giorni[d.getDay()] + ' ' + d.getDate() + ' ' + mesi[d.getMonth()] + '</small></h3>' +
      '<ul class="orario-list">' + rows + '</ul>';
  }

  function render() {
    var today = new Date();
    var tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    box.innerHTML = '<h2 class="group-label">Orario</h2>' + day('Oggi', today) + day('Domani', tomorrow);
    box.hidden = false;
  }

  render();
  /* se l'app resta aperta oltre la mezzanotte, ricalcola al ritorno in primo piano */
  document.addEventListener('visibilitychange', function () { if (!document.hidden) render(); });
})();
