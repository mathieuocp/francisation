/* Couche de données. L'interface passe TOUJOURS par l'objet D ; rien d'autre ne lit ni n'écrit les données.
   Version de démonstration : tout reste dans le navigateur (localStorage), un seul appareil.
   Pour PostgreSQL : garder les mêmes fonctions et remplacer leur contenu par des appels au serveur.
   La vérification des NIP et des droits devra alors se faire sur le serveur (NIP hachés). */
const D = (() => {
  const CLE = 'francisation-demo-1', JOUR = 864e5, MAX_ESSAIS = 5, BLOCAGE = 6e4;
  let db;

  function sauver() { try { localStorage.setItem(CLE, JSON.stringify(db)); } catch { /* mémoire seulement */ } }
  function charger() {
    try { db = JSON.parse(localStorage.getItem(CLE)); } catch { db = null; }
    if (!db) { db = demo(); sauver(); }
    if (!db.v) { /* première version : l'impératif était le seul savoir */
      db.v = 2; db.tentatives.forEach(t => { t.v ||= 'imp'; }); db.series.forEach(x => { x.v ??= 'imp'; }); db.missions.forEach(m => { m.savoir ??= 'imp'; }); sauver();
    }
    if (db.v < 3) { /* 0.24 : questions réécrites sous le même numéro ; l'approbation de l'ancien texte ne vaut plus */
      const reecrites = ['n1-14', 'n3-06', 'n3-07', 'n3-08', 'n3-11', 'lieu1-4', 'lieu1-6', 'lieu1-7', 'lieu1-8', 'lieu1-9'];
      db.v = 3; db.validees = (db.validees || []).filter(id => !reecrites.includes(id)); sauver();
    }
    db.masques ||= []; /* savoirs retirés de l'accueil : « groupe|savoir|niveau » */
    db.exceptions ||= {}; /* choix différent du groupe pour un élève : « élève|savoir|niveau » → vu ou non */
  }
  const nid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  /* Élèves et résultats fictifs, toujours les mêmes (suite pseudo-aléatoire fixe). */
  function demo() {
    let g = 7; const h = () => (g = (g * 16807) % 2147483647) / 2147483647;
    const eleves = [
      ['AB1', 1, .62], ['LM1', 1, .85], ['SK1', 2, .55], ['JP1', 2, .8], ['ML1', 2, .7],
      ['ML2', 3, .6], ['DR1', 3, .9], ['YT1', 4, .72], ['CV1', 4, .58], ['NH1', 4, .88]
    ].map(([ini, niveau, f], k) => ({ id: 'e' + k, groupe: k === 9 ? 'g2' : 'g1', ini, nip: '1234', niveau, f, essais: 0, bloque: 0 }));
    const dur = { sens: .1, phrase: .05, tuvous: 0, forme: -.18, pronom: -.12, neg: -.1 };
    const tentatives = [], series = [], now = Date.now();
    for (const e of eleves) {
      const blocs = Object.keys(SAVOIRS).filter(v => SAVOIRS[v].n[e.niveau]);
      /* Le dernier bloc reste à commencer ; les autres ont deux séries, l'impératif trois. */
      blocs.slice(0, -1).forEach((v, b) => { for (let j = 0; j < (v === 'imp' ? 3 : 2); j++) {
        const d = now - (1 + j * 6 + b + Math.floor(h() * 3)) * JOUR, qs = QUESTIONS.filter(q => q.n === e.niveau && q.v === v).sort(() => h() - .5).slice(0, 9), biais = (h() - .5) * .3;
        let ok1 = 0, nb = 0;
        qs.forEach((q, k) => {
          const t = { id: `t${e.id}-${v}-${j}-${k}`, e: e.id, q: q.id, n: q.n, v, s: q.s, d: d + k * 3e4, dur: 5 + Math.round(h() * 14) };
          if (q.t === 'carte') t.auto = h() < e.f ? 'facile' : 'revoir';
          else {
            t.ok1 = h() < e.f + (dur[q.s] || 0) + biais + (2 - j) * .06; t.ok = t.ok1 || h() < .8; nb++; ok1 += t.ok1;
            if (!t.ok1) { const er = q.m ? q.m.map(m => m[1]) : q.er ? Object.values(q.er) : [C.errAssoc(q)]; t.err = er[Math.floor(h() * er.length)]; }
          }
          tentatives.push(t);
        });
        series.push({ e: e.id, d, nb, ok1, v, m: v === 'imp' && j === 0 && e.groupe === 'g1' && h() < .6 ? 'm1' : null });
      } });
      delete e.f;
    }
    return {
      v: 3, enseignant: { nip: '0000' },
      groupes: [{ id: 'g1', code: 'FRAN-1', nom: 'Francisation, jour' }, { id: 'g2', code: 'FRAN-2', nom: 'Francisation, soir' }],
      eleves, tentatives, series,
      missions: [{ id: 'm1', titre: 'Donner et comprendre une consigne', groupe: 'g1', savoir: 'imp', points: [], nb: 8, echeance: jourLocal(now + 5 * JOUR), eleves: [], msg: '', d: now - 5 * JOUR }],
      retirees: [], validees: []
    };
  }
  function jourLocal(t) { const d = new Date(t); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); }
  const copie = x => JSON.parse(JSON.stringify(x));
  const sansNip = ({ nip, essais, bloque, ...e }) => e;
  /* Initiales comparées sans espace ni accent : « ml 1 » trouve ML1. */
  const cle = s => s.normalize('NFD').replace(/[\u0300-\u036f\s]/g, '').toUpperCase();
  charger();
  /* Deux onglets ouverts (élève et enseignante) : reprendre ce que l'autre vient d'enregistrer. */
  addEventListener('storage', e => { if (e.key === CLE || e.key === null) charger(); });

  return {
    jourLocal,
    async reinitialiser() { db = demo(); db.masques = []; db.exceptions = {}; sauver(); },
    async connexionEleve(code, ini, nip) {
      const g = db.groupes.find(x => x.code.toUpperCase() === code.trim().toUpperCase());
      const e = g && db.eleves.find(x => x.groupe === g.id && cle(x.ini) === cle(ini));
      if (!e) return { erreur: 'Vérifiez le groupe, les initiales avec le numéro (ML1) et le code.' };
      if (e.bloque > Date.now()) return { erreur: 'Trop d’essais. Attendez une minute ou demandez de l’aide en classe.' };
      if (e.nip !== nip) {
        if (++e.essais >= MAX_ESSAIS) { e.essais = 0; e.bloque = Date.now() + BLOCAGE; }
        sauver(); return { erreur: 'Vérifiez le groupe, les initiales avec le numéro (ML1) et le code.' };
      }
      e.essais = 0; sauver(); return { eleve: sansNip(e) };
    },
    async connexionEnseignant(nip) { return nip === db.enseignant.nip ? { ok: true } : { erreur: 'Vérifiez le code, puis réessayez.' }; },
    async lire() { return copie({ groupes: db.groupes, eleves: db.eleves.map(sansNip), tentatives: db.tentatives, series: db.series, missions: db.missions, retirees: db.retirees, validees: db.validees, masques: db.masques, exceptions: db.exceptions }); },
    async ajouterTentative(t) { const x = { id: nid('t'), d: Date.now(), ...t }; db.tentatives.push(x); sauver(); return x.id; },
    async repriseReussie(id) { const t = db.tentatives.find(x => x.id === id); if (t) { t.ok = true; sauver(); } },
    async finSerie(s) { db.series.push({ d: Date.now(), ...s }); sauver(); },
    async changerNiveau(id, n) { db.eleves.find(e => e.id === id).niveau = n; sauver(); },
    /* Les initiales reçoivent un numéro : deux « ML » du même groupe deviennent ML1 et ML2. */
    async ajouterEleve(groupe, lettres, niveau, nip) {
      const base = lettres.trim().toUpperCase(); let k = 1;
      while (db.eleves.some(e => e.groupe === groupe && cle(e.ini) === cle(base + k))) k++;
      const e = { id: nid('e'), groupe, ini: base + k, nip, niveau, essais: 0, bloque: 0 };
      db.eleves.push(e); sauver(); return sansNip(e);
    },
    async nouveauNip(id, nip) { Object.assign(db.eleves.find(e => e.id === id), { nip, essais: 0, bloque: 0 }); sauver(); },
    async supprimerEleve(id) {
      db.eleves = db.eleves.filter(e => e.id !== id); db.tentatives = db.tentatives.filter(t => t.e !== id); db.series = db.series.filter(s => s.e !== id); for (const k of Object.keys(db.exceptions)) if (k.startsWith(id + '|')) delete db.exceptions[k];
      /* Une mission qui ne visait que cet élève est retirée : une liste vide voudrait dire « tout le groupe ». */
      db.missions = db.missions.filter(m => { if (!m.eleves.includes(id)) return true; m.eleves = m.eleves.filter(x => x !== id); return m.eleves.length; });
      sauver();
    },
    async ajouterGroupe(nom, code) {
      code = code.trim().toUpperCase();
      if (db.groupes.some(g => g.code === code)) return { erreur: 'Ce code de groupe existe déjà. Choisissez un autre code.' };
      db.groupes.push({ id: nid('g'), nom: nom.trim(), code }); sauver(); return {};
    },
    async ajouterMission(m) { db.missions.push({ id: nid('m'), d: Date.now(), ...m }); sauver(); },
    async supprimerMission(id) { db.missions = db.missions.filter(m => m.id !== id); sauver(); },
    async proposerSavoir(groupe, savoir, niveau, oui) {
      const k = [groupe, savoir, niveau].join('|'); db.masques = db.masques.filter(x => x !== k); if (!oui) db.masques.push(k);
      /* Une exception devenue identique au choix du groupe n'en est plus une. */
      for (const e of db.eleves) if (e.groupe === groupe) { const x = [e.id, savoir, niveau].join('|'); if (db.exceptions[x] === oui) delete db.exceptions[x]; }
      sauver();
    },
    async choisirPourEleve(id, savoir, niveau, oui) {
      const k = [id, savoir, niveau].join('|'), g = db.eleves.find(e => e.id === id).groupe;
      if (oui === !db.masques.includes([g, savoir, niveau].join('|'))) delete db.exceptions[k]; else db.exceptions[k] = oui; sauver();
    },
    async commeGroupe(id, niveau) { for (const k of Object.keys(db.exceptions)) { const [e, , n] = k.split('|'); if (e === id && +n === niveau) delete db.exceptions[k]; } sauver(); },
    async etatQuestion(id, etat) {
      db.retirees = db.retirees.filter(x => x !== id); db.validees = db.validees.filter(x => x !== id);
      if (etat === 'retiree') db.retirees.push(id); if (etat === 'validee') db.validees.push(id); sauver();
    }
  };
})();
