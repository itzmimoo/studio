/* Orario: mostra "Oggi" e "Domani" in fondo alla home.
   Per cambiarlo basta modificare le righe qui sotto: ogni giorno è una lista
   di ["inizio", "fine", "materia"]. Giorni: 1 lunedì, 2 martedì, 3 mercoledì, 4 giovedì,
   5 venerdì, 6 sabato, 0 domenica. Se tutti i giorni sono vuoti il blocco
   resta nascosto. Si aggiorna da solo ogni giorno (usa la data del telefono). */
(function () {
  var ORARIO = {
    1: [["08:00", "09:00", "Ed. Fisica"], ["09:00", "10:00", "Ed. Fisica"], ["10:00", "11:00", "Matematica"], ["11:10", "12:00", "Inglese"], ["12:00", "13:00", "G.P.O.I."]],
    2: [["08:00", "09:00", "Italiano"], ["09:00", "10:00", "Storia"], ["10:00", "11:00", "Inglese"], ["11:10", "12:00", "Matematica"], ["12:00", "13:00", "Lab. Sistemi e reti"], ["13:00", "13:50", "Lab. Sistemi e reti"]],
    3: [["08:00", "09:00", "Sistemi e reti"], ["09:00", "10:00", "G.P.O.I."], ["10:00", "11:00", "Lab. Informatica"], ["11:10", "12:00", "Lab. Informatica"], ["12:00", "13:00", "Italiano"]],
    4: [["08:00", "09:00", "Storia"], ["09:00", "10:00", "Lab. T.P.S.I.T."], ["10:00", "11:00", "Lab. T.P.S.I.T."], ["11:10", "12:00", "Sistemi e reti"], ["12:00", "13:00", "Informatica"], ["13:00", "13:50", "Lab. G.P.O.I."]],
    5: [["08:00", "09:00", "Inglese"], ["09:00", "10:00", "Religione"], ["10:00", "11:00", "Italiano"], ["11:10", "12:00", "Italiano"], ["12:00", "13:00", "Informatica"]],
    6: [["08:00", "09:00", "Lab. T.P.S.I.T."], ["09:00", "10:00", "Lab. Informatica"], ["10:00", "11:00", "Lab. Informatica"], ["11:10", "12:00", "Matematica"], ["12:00", "13:00", "T.P.S.I.T."]],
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
      ? lessons.map(function (l) {
          return '<li><span class="t">' + esc(l[0]) + '<small>' + esc(l[1]) + '</small></span><span class="m">' + esc(l[2]) + '</span></li>';
        }).join('')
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
