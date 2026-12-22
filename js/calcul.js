/* Calculs purs : correction, choix des questions, réussite. Aucun accès à la page ni aux données. */
const C = (() => {
  const SEUIL = 80, MIN = 3, FENETRE = 10;
  const norme = s => s.toLowerCase().replace(/[’‘`´]/g, '\'').replace(/' +/g, '\'').replace(/[‐‑–]/g, '-').replace(/\s+/g, ' ').replace(/\s*-\s*/g, '-').replace(/[\s.!«»"]+$|^[\s«»"]+/g, '');
  /* Corrige une réponse. Renvoie { ok, err }. */
  function corriger(q, rep) {
    if (q.r) {
      const r = norme(rep);
      if (q.r.some(x => norme(x) === r)) return { ok: true };
      const e = Object.entries(q.er || {}).find(([k]) => norme(k) === r);
      return { ok: false, err: e ? e[1] : undefined };
    }
    if (rep === q.b) return { ok: true };
    return { ok: false, err: (q.m.find(m => m[0] === rep) || [])[1] };
  }
  const errAssoc = q => q.e || (q.s === 'tuvous' ? 'tuvous' : 'sens');
  const melange = (t, h = Math.random) => { t = t.slice(); for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(h() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };
  /* Association : deux colonnes mélangées, sans jamais placer une réponse en face de son mot. */
  function colonnes(n) {
    const g = melange([...Array(n).keys()]); let dr;
    do dr = melange(g); while (n > 1 && dr.some((x, i) => x === g[i]));
    return { g, dr };
  }
  /* Répétition espacée (docs/memorisation.md). Chaque question a sa date de retour, calculée à partir des réponses déjà enregistrées.
     Réussie à la date prévue ou après : délai suivant. Ratée : retour au premier délai. Réussie avant la date : rien ne change. */
  const DELAIS = [1, 3, 7, 14, 30, 60]; /* jours */
  const jour = t => new Date(t).setHours(0, 0, 0, 0), plus = (t, n) => { const d = new Date(jour(t)); d.setDate(d.getDate() + n); return d.getTime(); };
  function rappels(ts) {
    const o = {};
    for (const t of ts.slice().sort((a, b) => a.d - b.d)) {
      const ok = t.auto ? t.auto === 'facile' : t.ok1, r = o[t.q] ||= { k: -1, du: 0 }; r.der = t.d; r.ok = ok;
      if (!ok) r.k = 0; else if (t.d >= r.du) r.k = Math.min(r.k + 1, DELAIS.length - 1); else continue;
      r.du = plus(t.d, DELAIS[r.k]);
    }
    return o;
  }
  /* Rendez-vous d'un groupe de questions : dernière pratique, prochaine date, nombre de questions à revoir maintenant. Rien si jamais pratiqué. */
  function rendezVous(questions, ts, quand = Date.now()) {
    const o = rappels(ts), l = questions.map(q => o[q.id]).filter(Boolean);
    return l.length ? { der: Math.max(...l.map(r => r.der)), du: Math.min(...l.map(r => r.du)), nb: l.filter(r => r.du <= quand).length } : null;
  }
  /* Série de révision : seulement les questions dont la date est arrivée, thèmes mélangés ; les moins solides d'abord, puis les plus en retard. */
  function revision(questions, ts, { nb = 10, quand = Date.now() } = {}) {
    const o = rappels(ts), l = melange(questions.filter(q => o[q.id]?.du <= quand)).sort((a, b) => o[a.id].k - o[b.id].k || o[a.id].du - o[b.id].du);
    const cartes = l.filter(q => q.t === 'carte').slice(0, 2);
    return [...melange(l.filter(q => q.t !== 'carte').slice(0, nb - cartes.length)), ...cartes];
  }
  /* Priorité : questions à revoir aujourd'hui, puis jamais vues, puis ratées, puis les plus anciennes. Cartes (2 au plus) à la fin. */
  function serie(questions, tentatives, { niveau, savoir = '', points = [], nb = 10, quand = Date.now() }) {
    const o = rappels(tentatives), rang = q => { const r = o[q.id]; return !r ? 1 : r.du <= quand ? 0 : r.ok ? 3 : 2; };
    const pool = melange(questions.filter(q => q.n === niveau && (!savoir || q.v === savoir) && (!points.length || points.includes(q.s))))
      .sort((a, b) => rang(a) - rang(b) || (rang(a) === 3 ? o[a.id].der - o[b.id].der : 0));
    const cartes = pool.filter(q => q.t === 'carte').slice(0, nb >= 8 ? 2 : 1), autres = pool.filter(q => q.t !== 'carte').slice(0, Math.max(1, nb - cartes.length));
    return [...melange(autres), ...cartes];
  }
  const pct = (a, b) => b ? Math.round(100 * a / b) : null;
  function stat(ts) {
    const x = ts.filter(t => t.auto === undefined);
    return { nb: ts.length, n: x.length, ok: pct(x.filter(t => t.ok).length, x.length), ok1: pct(x.filter(t => t.ok1).length, x.length), dur: ts.length ? Math.round(ts.reduce((s, t) => s + t.dur, 0) / ts.length) : null };
  }
  /* Maîtrise d'un point : réussite du premier coup sur les 10 dernières réponses ; 3 réponses au minimum. */
  function maitrise(ts) {
    const x = ts.filter(t => t.auto === undefined).sort((a, b) => b.d - a.d).slice(0, FENETRE), p = pct(x.filter(t => t.ok1).length, x.length);
    return { n: x.length, p, etat: x.length < MIN ? 'peu' : p >= SEUIL ? 'reussi' : 'travail' };
  }
  /* Progression de l'élève : questions dont la dernière réponse est bonne du premier coup (cartes exclues). */
  function progres(questions, ts) {
    /* Une question réussie une fois reste comptée : la progression ne recule jamais. Les erreurs reviennent par les dates de révision. */
    const ok = new Set(ts.filter(t => t.ok1).map(t => t.q)), l = questions.filter(q => q.t !== 'carte'), n = l.filter(q => ok.has(q.id)).length;
    return { n, total: l.length, p: pct(n, l.length) ?? 0, vu: ts.length > 0 };
  }
  function erreurs(ts) {
    const o = {}; for (const t of ts) if (t.err) { const k = o[t.err] ||= { code: t.err, nb: 0, el: new Set() }; k.nb++; k.el.add(t.e); }
    return Object.values(o).sort((a, b) => b.nb - a.nb).map(k => ({ ...k, el: [...k.el] }));
  }
  return { colonnes, DELAIS, jour, plus, rappels, rendezVous, revision, errAssoc, SEUIL, MIN, FENETRE, corriger, melange, serie, stat, maitrise, progres, erreurs, pct };
})();
if (typeof module !== 'undefined') module.exports = C;
