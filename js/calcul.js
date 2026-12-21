/* Calculs purs : correction, choix des questions, réussite. Aucun accès à la page ni aux données. */
const C = (() => {
  const SEUIL = 80, MIN = 3, FENETRE = 10;
  const norme = s => s.toLowerCase().replace(/[’‘`]/g, '\'').replace(/[‐‑–]/g, '-').replace(/\s+/g, ' ').replace(/\s*-\s*/g, '-').replace(/[\s.!«»"]+$|^[\s«»"]+/g, '');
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
  /* Priorité : questions jamais vues, puis ratées, puis les plus anciennes. Cartes (2 au plus) à la fin. */
  function serie(questions, tentatives, { niveau, savoir = '', points = [], nb = 10 }) {
    const der = {}; for (const t of tentatives) if (!der[t.q] || der[t.q].d < t.d) der[t.q] = t;
    const rang = q => { const t = der[q.id]; return !t ? 0 : t.ok1 === false || t.auto === 'revoir' ? 1 : 2; };
    const pool = melange(questions.filter(q => q.n === niveau && (!savoir || q.v === savoir) && (!points.length || points.includes(q.s))))
      .sort((a, b) => rang(a) - rang(b) || (rang(a) === 2 ? der[a.id].d - der[b.id].d : 0));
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
    const der = {}; for (const t of ts) if (!der[t.q] || der[t.q].d < t.d) der[t.q] = t;
    const l = questions.filter(q => q.t !== 'carte'), n = l.filter(q => der[q.id]?.ok1).length;
    return { n, total: l.length, p: pct(n, l.length) ?? 0, vu: ts.length > 0 };
  }
  function erreurs(ts) {
    const o = {}; for (const t of ts) if (t.err) { const k = o[t.err] ||= { code: t.err, nb: 0, el: new Set() }; k.nb++; k.el.add(t.e); }
    return Object.values(o).sort((a, b) => b.nb - a.nb).map(k => ({ ...k, el: [...k.el] }));
  }
  return { errAssoc, SEUIL, MIN, FENETRE, corriger, melange, serie, stat, maitrise, progres, erreurs, pct };
})();
if (typeof module !== 'undefined') module.exports = C;
