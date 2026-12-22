{
  const $ = s => document.querySelector(s), app = $('#app');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' }[c]));
  const P = p => p === null ? '—' : p + ' %';
  const TYPES = { choix: 'Choix de réponse', trou: 'Mots manquants', assoc: 'Association', carte: 'Carte recto verso' };
  const Q = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));
  const savoirsDe = n => Object.keys(SAVOIRS).filter(v => SAVOIRS[v].n[n]), pointsDe = (v, n) => Object.keys(SAVOIRS[v].n[n]?.p || {});
  const gras = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const date = t => new Date(t).toLocaleDateString('fr-CA', { day: 'numeric', month: 'short' }).replace(/^1 /, '1er ');
  const image = s => /^\p{Extended_Pictographic}\uFE0F?$/u.test(s);
  let S = { vue: 'entree' }, B = null, actions = {};

  /* Espaces insécables (OQLF) : devant « : », « % », « $ », dans les guillemets et entre un nombre et son unité. */
  const insecables = el => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode());) { const t = n.data.replace(/ (?=[:»%$])/g, '\u00a0').replace(/« /g, '«\u00a0').replace(/(\d) (?=\d{3}\b|(?:h|kg|s)\b)/g, '$1\u00a0'); if (t !== n.data) n.data = t; } };
  /* Essai d'un niveau par l'enseignante : les réponses restent dans S.prof et ne touchent jamais les résultats de l'élève. */
  const lire = async () => { B = await D.lire(); if (S.prof) { B.tentatives.push(...S.prof.t); B.series.push(...S.prof.s); } };
  const ecrire = {
    tentative: async t => { if (!S.prof) return D.ajouterTentative(t); const id = 'essai' + S.prof.t.length; S.prof.t.push({ id, d: Date.now(), ...t }); return id; },
    reprise: async id => { if (!S.prof) return D.repriseReussie(id); S.prof.t.find(t => t.id === id).ok = true; },
    fin: async s => { if (!S.prof) return D.finSerie(s); S.prof.s.push({ d: Date.now(), ...s }); }
  };
  const actives = () => QUESTIONS.filter(q => !B.retirees.includes(q.id));
  async function dessiner(garderDefil) {
    await lire(); fermerAide();
    /* Élève supprimé ou exercice retiré dans un autre onglet : revenir à un écran utile, avec une explication. */
    if (['eleve', 'niveau', 'bloc', 'agenda', 'serie', 'bilan'].includes(S.vue) && !moi()) S = { vue: 'entree' };
    if (S.vue === 'bloc' && (S.mi && !B.missions.some(m => m.id === S.mi) || !possible({ savoir: S.bloc, points: B.missions.find(m => m.id === S.mi)?.points || [] }, moi().niveau))) Object.assign(S, { vue: 'eleve', mi: null, avis: 'Cet exercice n’est plus disponible.' }); const y = scrollY, defil = garderDefil ? [...app.querySelectorAll('.defile')].map(x => x.scrollLeft) : [], a = document.activeElement, f = a?.id ? '#' + a.id : a?.dataset?.a ? `[data-a="${a.dataset.a}"]${a.dataset.v === undefined ? '' : `[data-v="${CSS.escape(a.dataset.v)}"]`}` : '';
    app.innerHTML = VUES[S.vue](); insecables(app); scrollTo(0, garderDefil ? y : 0); app.querySelectorAll('.defile').forEach((x, i) => { x.scrollLeft = defil[i] || 0; });
    /* Clavier : garder la place ; si le bouton a disparu, aller à la première réponse possible. */
    if (f) { const c = app.querySelector(f), libre = c && !c.disabled ? c : S.vue === 'serie' ? app.querySelector('.choix button:not(:disabled), .paires button:not(:disabled), [data-a=verso], [data-a=auto]') : null, h = app.querySelector('h1'); if (libre) libre.focus({ preventScroll: true }); else if (h && S.vue !== 'serie') { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
    const mixte = $('[data-mixte]'); if (mixte) mixte.indeterminate = true; /* case du haut : une partie des savoirs choisie */
    if (S.vue === 'serie') $('#rep')?.focus();
  }
  const aller = o => { Object.assign(S, o); return dessiner(); };
  const moi = () => B.eleves.find(x => x.id === S.eleve), qDe = (v, n) => actives().filter(q => q.v === v && q.n === n);
  /* Progression : une quantité en mots et une barre. « plus » : questions réussies gagnées pendant la série. */
  const barreProg = (titre, p, plus = 0, bas = '') => `<section class="progres"><h2>${titre}</h2><span>${p.n && p.n === p.total ? ic('ok') + ' ' : ''}<b>${p.n}</b> question${p.n > 1 ? 's' : ''} réussie${p.n > 1 ? 's' : ''} sur ${p.total}</span><div class="barre"><i style="width:${p.p}%"></i></div>${plus > 0 ? `<p class="plus">${ic('ok')}<b>+ ${plus}</b> ${plus > 1 ? 'nouvelles questions réussies' : 'nouvelle question réussie'}</p>` : ''}${bas}</section>`;
  const progresDe = (e, v, pts = []) => C.progres(v ? qDe(v, e.niveau).filter(q => !pts.length || pts.includes(q.s)) : matiere(e).qs, B.tentatives.filter(t => t.e === e.id && t.n === e.niveau));
  const avancement = p => !p.total ? '' : !p.vu ? `${ic('jouer')} À commencer` : p.total && p.n === p.total ? `${ic('ok')} Tout est réussi` : `${ic('verifier')} <span aria-label="${p.n} réussies sur ${p.total}">${p.n} / ${p.total}</span>`;
  /* Répétition espacée : dates en toutes lettres (« demain, mardi 22 décembre »). */
  const enLettres = t => new Date(t).toLocaleDateString('fr-CA', { weekday: 'long', day: 'numeric', month: 'long' }).replace(/ 1 /, ' 1er ');
  const jourRdv = t => { const j = C.jour(t), a = C.jour(Date.now()); return j <= a ? 'Aujourd’hui' : j === C.plus(a, 1) ? 'Demain, ' + enLettres(t) : enLettres(t).replace(/^./, c => c.toUpperCase()); };
  const matiere = e => ({ qs: actives().filter(q => q.n === e.niveau && voit(e, q.v)), ts: B.tentatives.filter(t => t.e === e.id && t.n === e.niveau) });
  const rdvThemes = e => { const { qs, ts } = matiere(e); return savoirsDe(e.niveau).map(v => [v, C.rendezVous(qs.filter(q => q.v === v), ts)]).filter(x => x[1]).sort((a, b) => a[1].du - b[1].du); };
  const etatRdv = r => !r ? '—' : C.jour(r.du) < C.jour(Date.now()) ? `À réviser depuis le ${date(r.du)}` : r.nb ? 'Aujourd’hui' : date(r.du);
  const echeance = m => !m.echeance ? '' : m.echeance < D.jourLocal(Date.now()) ? `À faire maintenant. Date prévue : ${enLettres(m.echeance + 'T12:00')}` : `À faire avant le ${enLettres(m.echeance + 'T12:00')}`;
  const themesDe = e => savoirsDe(e.niveau).filter(v => voit(e, v) && qDe(v, e.niveau).length), nbThemes = e => themesDe(e).length, estNeuf = (e, v) => !B.tentatives.some(t => t.e === e.id && t.n === e.niveau && t.v === v);
  /* Fait aujourd'hui : plus rien à revoir, et soit toutes les parties terminées aujourd'hui, soit des questions qui étaient dues aujourd'hui. Une série arrêtée ou une seule partie ne suffit pas. */
  const auj = t => C.jour(t) === C.jour(Date.now()), seriesAuj = e => B.series.filter(s => s.e === e.id && auj(s.d));
  const revu = (e, v) => {
    const { qs, ts } = matiere(e), q = qs.filter(x => x.v === v), r = C.rendezVous(q, ts); if (!r || r.nb || !auj(r.der)) return false;
    const tous = [...new Set(q.map(x => x.s))], faits = seriesAuj(e).filter(s => s.v === v).flatMap(s => s.p?.length ? s.p : tous);
    return tous.every(p => faits.includes(p)) || C.rendezVous(q, ts.filter(t => !auj(t.d)))?.nb > 0;
  };
  const missionsDe = e => B.missions.filter(m => m.groupe === e.groupe && (!m.eleves.length || m.eleves.includes(e.id)) && possible(m, e.niveau) && !B.series.some(s => s.e === e.id && s.m === m.id)).sort((a, b) => (a.echeance || '9').localeCompare(b.echeance || '9'));
  /* La suite, dans le même ordre que l'accueil : thème à revoir, mission, thème jamais pratiqué, puis un thème pas encore fait aujourd'hui. */
  const suite1 = (e, v) => {
    const l = themesDe(e).filter(x => x !== v && !revu(e, x)), { qs, ts } = matiere(e), du = l.find(x => C.rendezVous(qs.filter(q => q.v === x), ts)?.nb), m = missionsDe(e)[0], x = du || l.find(y => estNeuf(e, y)) || l[0];
    return m && !du ? `<button class="p" data-a="ouvrirMission" data-v="${m.id}">${ic('mission')}Mission : ${esc(m.titre)}</button>` : x ? `<button class="p" data-a="bloc" data-v="${x}">${ic('jouer')}Thème suivant : ${SAVOIRS[x].nom}</button>` : '';
  };
  const quoiFaire = bt => bt ? 'Continuez ou pratiquez de nouveau.' : !nbThemes(moi()) ? 'Demandez la suite en classe.' : 'Tous les thèmes sont faits. Revenez à la prochaine date.';
  const propose = (g, v, n) => !B.masques.includes([g, v, n].join('|'));
  /* Choix du groupe, sauf si l'enseignante a fait une exception pour cet élève. */
  const exception = (e, v) => B.exceptions[[e.id, v, e.niveau].join('|')], voit = (e, v) => exception(e, v) ?? propose(e.groupe, v, e.niveau), differe = (e, v) => voit(e, v) !== propose(e.groupe, v, e.niveau);
  /* Une mission reste possible s'il reste au moins une question active à ce niveau. */
  const possible = (m, n) => !m.savoir || qDe(m.savoir, n).some(q => !m.points.length || m.points.includes(q.s));
  const FAMILLE = { alpha: 4, fprof: 2, fnat: 2, quoi: 3, hda: 4, moitoi: 3, et: 4, ordre: 4, imp: 1, etre: 1, mod: 1, futur: 1, pc: 1, impf: 1, def: 2, indef: 2, poss: 2, dem: 2, part: 2, contr: 2, cod: 3, ci: 3, lieu: 4, negp: 4, ponct: 4, comp: 4, quest: 4, inter: 4, cest: 4, nb: 2, pers: 3 }; /* couleur : verbes, déterminants, pronoms, phrase */
  const tuile = (k, c) => `<span class="tuile k${c}">${ic(k)}</span>`, tuileSavoir = v => tuile(v, FAMILLE[v]);
  const aide = k => `<button type="button" class="aide" data-a="aide" data-v="${k}" aria-expanded="false" aria-label="Aide : ${AIDE[k][0]}">i</button>`;
  const fermerAide = () => { $('#bulle').hidden = true; $('.aide[aria-expanded=true]')?.setAttribute('aria-expanded', 'false'); };
  const VERSION = `<span class="version">Version ${MODIFS[0][0]}<button type="button" class="aide" data-a="modifs" aria-label="Dernières modifications">i</button></span>`;
  const jourLong = d => new Date(d + 'T12:00').toLocaleDateString('fr-CA', { day: 'numeric', month: 'long', year: 'numeric' });
  $('#maj').innerHTML = `<button type="button" class="lien" id="voir-guide">${ic('guide')}Guide</button><button type="button" class="lien" id="voir-apropos">À propos de la plateforme</button><br>Dernière mise à jour : ${jourLong(MODIFS[0][1])}`;
  /* Fenêtre par-dessus la page : rien de ce qui est commencé ne se perd ; le chronomètre de la question s'arrête. */
  let ouvert = 0;
  const fenetre = (titre, contenu) => {
    const d = $('#apropos'); d.setAttribute('aria-label', titre);
    d.innerHTML = `<div class="tete"><h1>${titre}</h1><button type="button" id="fermer-apropos">${ic('arreter')}Fermer</button></div>${contenu}`;
    insecables(d); window.speechSynthesis?.cancel(); ouvert = Date.now(); d.showModal(); d.scrollTop = 0;
  };
  $('#voir-apropos').addEventListener('click', () => {
    const n = { faits: [1, 2, 3, 4].reduce((s, k) => s + savoirsDe(k).length, 0), reste: Object.values(A_CREER).flat().length, ok: QUESTIONS.filter(q => B.validees.includes(q.id)).length, total: QUESTIONS.length };
    fenetre('À propos de la plateforme', APROPOS(n).map(([i, c, t, h]) => `<section class="carte"><h2>${tuile(i, c)}${t}</h2>${h}</section>`).join(''));
  });
  /* Guide : l'élève voit ses étapes ; l'enseignante voit ses onglets, puis les étapes de l'élève ; la page d'entrée montre les deux. */
  $('#voir-guide').addEventListener('click', () => {
    const ligne = ([i, c, t, d], k, num) => `<li>${num ? `<span class="no">${k + 1}</span>` : ''}${tuile(i, c)}<div><b>${t}</b><br>${d}</div></li>`, prof = S.vue === 'prof', seul = !prof && S.vue !== 'entree';
    const eleve = `<section class="carte"><h2>${seul ? 'Quoi faire?' : `${tuile('eleve', 1)}Pour l’élève`}</h2><ol class="pas">${GUIDE.eleve.map((x, k) => ligne(x, k, true)).join('')}</ol></section>`;
    const onglets = `<section class="carte"><h2>${tuile('enseignant', 2)}Pour l’enseignante ou l’enseignant</h2><ul class="pas sans">${Object.entries(ONGLETS).map(([k, [n, , i, c]]) => ligne([i, c, n, GUIDE.prof[k]])).join('')}</ul><p>Touchez un bouton « i » pour lire une explication.</p></section>`;
    fenetre('Guide', seul ? eleve : `${prof ? onglets + eleve : eleve + onglets}<button type="button" id="imprimer">${ic('imprimer')}Imprimer le guide</button>`);
  });
  $('#apropos').addEventListener('click', e => { if (e.target.closest('#imprimer')) print(); else if (e.target.closest('#fermer-apropos') || horsCadre(e, $('#apropos'))) $('#apropos').close(); });
  $('#apropos').addEventListener('close', () => { if (S.serie) S.serie.t0 += Date.now() - ouvert; });
  $('#modifs').innerHTML = `<div class="tete"><h2>Dernières modifications</h2><button type="button" id="fermer-modifs">${ic('arreter')}Fermer</button></div><ul class="liste">${MODIFS.slice(0, 10).map(([v, d, t]) => `<li>${t}<br><span class="doux">Version ${v}, ${jourLong(d)}</span></li>`).join('')}</ul>`;
  insecables($('#modifs')); insecables($('#maj'));
  /* Clic à côté de la fenêtre, et non dans sa marge intérieure. */
  const horsCadre = (e, d) => { const r = d.getBoundingClientRect(); return e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom); };
  $('#modifs').addEventListener('click', e => { if (e.target.closest('#fermer-modifs') || horsCadre(e, $('#modifs'))) $('#modifs').close(); });
  const DEMO = '<p class="demo">Démonstration : élèves et résultats fictifs, gardés dans ce navigateur seulement.</p>';

  /* Voix de l'appareil, en français, pour écouter l'énoncé. */
  function dire(t) { t = t.replace(/ \/ /g, ', ');
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/___/g, '…').replace(/\p{Extended_Pictographic}|[\u200d\uFE0F«»→]/gu, ' '));
    u.lang = 'fr-CA'; u.rate = .85; const v = speechSynthesis.getVoices(); u.voice = v.find(x => x.lang.replace('_', '-') === 'fr-CA') || v.find(x => x.lang.startsWith('fr')) || null; speechSynthesis.speak(u);
  }

  const VUES = {
    entree: () => `<div class="tete"><h1>Révision en francisation</h1>${VERSION}</div>${DEMO}
      <div class="entree">
      <form class="carte" data-f="eleve"><h2>${tuile('eleve', 1)}Élève</h2><p>Écrivez votre groupe, vos initiales et votre code.</p>
        <label>Groupe<input id="c-groupe" autocomplete="off" required value="FRAN-1"></label>
        <label>Initiales<input id="c-ini" autocomplete="off" required placeholder="ML1"></label>
        <label>Code à 4 chiffres<input id="c-nip" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" required></label>
        <p class="err" id="e-eleve" role="alert" hidden></p><button class="p">${ic('jouer')}Entrer</button></form>
      <div><form class="carte" data-f="prof"><h2>${tuile('enseignant', 2)}Espace enseignant</h2>
        <label>Code<input id="c-prof" type="password" inputmode="numeric" maxlength="4" autocomplete="off" required></label>
        <p class="err" id="e-prof" role="alert" hidden></p><button class="p">${ic('jouer')}Entrer</button></form>
      <div class="carte"><h2>${tuile('essai', 4)}Essayer sans code${aide('essai')}</h2><div class="rang">
        ${[['AB1', 1], ['ML1', 2], ['ML2', 3], ['YT1', 4]].map(([i, n]) => `<button data-a="essai" data-v="${i}">${ic('eleve')}Élève, niveau ${n}</button>`).join('')}
        <button data-a="essaiProf">${ic('enseignant')}Espace enseignant</button></div></div></div></div>`,

    /* Accueil : un seul chemin, des cartes numérotées à faire dans l'ordre. Les thèmes sont à l'intérieur (vue « niveau »). */
    eleve: () => {
      const e = moi(), { qs, ts } = matiere(e), rdv = C.rendezVous(qs, ts), nbRev = C.revision(qs, ts).length, n = nbThemes(e), neufs = themesDe(e).filter(v => estNeuf(e, v)), fini = rdv && !rdv.nb && seriesAuj(e).length > 0, pn = progresDe(e);
      const ms = missionsDe(e);
      /* Trois catégories, dans l'ordre : réviser, découvrir, pratiquer librement. Les numéros se suivent. */
      const groupes = [['agenda', fini ? 'Révision' : 'À réviser', rdv?.nb ? [['agenda', 1, 'Questions à revoir', `${nbRev} question${nbRev > 1 ? 's' : ''} pour vous améliorer.`, `data-a="reviser"`, 'Réviser']] : fini ? [['ok', 0, 'C’est fait pour aujourd’hui', 'Continuez avec le numéro 1 ou pratiquez de nouveau.', `data-a="reprendre"`, 'Pratiquer de nouveau', true]] : []], ['nouveau', 'Nouveau', [...ms.map(m => ['mission', 2, `Mission : ${esc(m.titre)}`, `${m.msg ? esc(m.msg) + '<br>' : ''}${m.echeance ? echeance(m) : 'Votre enseignante ou enseignant vous donne cet exercice.'}`, `data-a="ouvrirMission" data-v="${m.id}"`, 'Ouvrir la mission']),
        ...neufs.slice(0, 1).map(v => [v, FAMILLE[v], `Nouveau thème : ${SAVOIRS[v].nom}`, SAVOIRS[v].n[e.niveau].ex || SAVOIRS[v].ex, `data-a="bloc" data-v="${v}"`, 'Ouvrir le thème'])]], ['partie', 'Au choix', n ? [['tout', 0, `Pratiquer le niveau ${e.niveau}`, `Il y a ${n} thème${n > 1 ? 's' : ''}. Choisissez un thème.`, `data-a="niveau"`, 'Voir les thèmes']] : []]].filter(g => g[2].length); let k = 0;
      return `<div class="tete"><div><h1>Bonjour ${esc(e.ini)}</h1><p style="margin:6px 0 0"><span class="niveau">Niveau ${e.niveau}</span></p></div><button data-a="sortir">${S.prof ? ic('retour') + 'Espace enseignant' : ic('quitter') + 'Quitter'}</button></div>${S.prof ? '<p class="demo">Essai : vos réponses ne sont pas enregistrées.</p>' : ''}${S.avis ? `<p class="retour" role="status">${esc(S.avis)}</p>` : ''}
      ${pn.n ? barreProg(`Ma progression, niveau ${e.niveau}`, pn) : ''}
      ${groupes.length ? `${!fini && groupes.flatMap(g => g[2]).length > 1 ? '<p class="guide">Commencez par le numéro 1.</p>' : ''}${groupes.map(([gi, titre, cartes]) => `<section class="cat"><h2>${ic(gi)}${titre}</h2><ol class="afaire">${cartes.map(([i, c, t, d, a, b, fait]) => `<li class="carte ${fait ? 'fait' : k ? '' : 'un'}"><span class="no">${fait ? '' : k + 1}</span>${tuile(i, c)}<div class="quoi"><h3>${t}</h3><p>${d}</p></div><button class="${fait || k++ ? '' : 'p'}" ${a}>${ic(fait ? 'revoir' : 'jouer')}${b}</button></li>`).join('')}</ol></section>`).join('')}` : '<p>Aucun exercice pour le moment. Demandez de l’aide en classe.</p>'}
      ${rdv ? `<section class="dates-bas"><p>${ic('agenda')}${rdv.nb ? 'Quand réviser? Regardez vos dates.' : `<b>Prochaine révision : ${jourRdv(rdv.du).replace(/^./, c => c.toLowerCase())}</b>`}</p><button data-a="agenda">${ic('agenda')}Mes dates</button></section>` : ''}`;
    },

    /* Tous les thèmes du niveau : tout mélanger, ou choisir un seul thème. */
    niveau: () => {
      const e = moi(), nb = C.serie(matiere(e).qs, [], { niveau: e.niveau }).length;
      return `<p><button data-a="accueil">${ic('maison')}Accueil</button></p><div class="tete"><h1>Pratiquer le niveau ${e.niveau}</h1></div>
      <section class="carte grand"><h2>${ic('tout')}Pratiquer tous les thèmes</h2><p>Répondez à ${nb} question${nb > 1 ? 's mélangées' : ''}.</p><button data-a="toutNiveau">${ic('jouer')}Commencer</button></section><p class="ou">ou</p>
      <section class="carte partie"><h2>${ic('partie')}Pratiquer un seul thème</h2><p>Choisissez un thème ci-dessous.</p><div class="points themes">${themesDe(e).map(v =>
        `<button data-a="bloc" data-v="${v}" class="${revu(e, v) ? 'fait' : ''}"><span class="titre">${tuileSavoir(v)}<b>${SAVOIRS[v].nom}</b></span>${revu(e, v) ? `<span class="neuf">${ic('ok')} Révisé aujourd’hui</span>` : ''}${estNeuf(e, v) ? `<span class="neuf">${ic('nouveau')} Nouveau</span>` : ''}<span class="ex">${SAVOIRS[v].n[e.niveau].ex || SAVOIRS[v].ex}</span></button>`).join('')}</div></section>`;
    },

    /* Calendrier de révision : chaque thème commencé, sa dernière pratique et sa prochaine date. */
    agenda: () => `<div class="serie"><p><button data-a="accueil">${ic('maison')}Accueil</button></p><h1>${tuile('agenda', 1)}Mes dates</h1><p>Notez vos dates. Revenez ces jours-là.</p>
      <ul class="liste dates">${rdvThemes(moi()).map(([v, r]) => `<li>${tuileSavoir(v)}<div><b>${SAVOIRS[v].nom}</b><br><span class="doux">Dernière fois : ${enLettres(r.der)}</span><br>${r.nb ? '<b class="du">À réviser aujourd’hui</b>' : `Prochaine fois : ${enLettres(r.du)}`}</div><button data-a="bloc" data-v="${v}" aria-label="Ouvrir ${SAVOIRS[v].nom}">${ic('jouer')}Ouvrir</button></li>`).join('')}</ul></div>`,

    /* Un thème ou une mission : où j'en suis, quoi retenir, tout faire, puis (en bas) une seule partie au choix. */
    bloc: () => {
      const e = moi(), v = S.bloc, sv = SAVOIRS[v], m = B.missions.find(x => x.id === S.mi), dans = s => !m?.points.length || m.points.includes(s), ts = B.tentatives.filter(t => t.e === e.id && t.v === v && t.n === e.niveau && dans(t.s)), qs = qDe(v, e.niveau).filter(q => dans(q.s)), fait = m && B.series.some(s => s.e === e.id && s.m === m.id), nb = C.serie(qs, ts, { niveau: e.niveau, nb: m ? m.nb : 10 }).length, p = C.progres(qs, ts), rdv = voit(e, v) && C.rendezVous(qs, ts), pts = pointsDe(v, e.niveau).filter(s => qs.some(q => q.s === s)), termine = m ? fait : revu(e, v), apres = termine ? suite1(e, v) : '';
      return `<div class="serie"><p>${m ? `<button data-a="accueil">${ic('maison')}Accueil</button>` : `<button data-a="niveau">${ic('retour')}Tous les thèmes</button>`}</p><div class="tete"><h1>${m ? tuile('mission', 2) + 'Mission : ' + esc(m.titre) : tuileSavoir(v) + sv.nom}</h1><span class="niveau">Niveau ${e.niveau}</span></div>${m && !fait && (m.msg || m.echeance) ? `<p>${esc(m.msg)} ${m.echeance ? echeance(m) + '.' : ''}</p>` : ''}
      ${barreProg('Ma progression', p, 0, rdv ? `<p class="prochain">${ic('agenda')}<span>Dernière fois : ${enLettres(rdv.der)}<br><b>${rdv.nb ? 'À réviser aujourd’hui' : `Prochaine fois : ${enLettres(rdv.du)}`}</b></span></p>` : '')}
      <section class="carte"><h2>${tuile('exemple', 4)}À retenir</h2><p>Lisez d’abord.</p><ul class="retenir">${sv.n[e.niveau].r.map(r => `<li>${gras(r)}</li>`).join('')}</ul></section>
      ${termine ? `<section class="carte fait"><h2>${tuile('ok', 0)}${m ? 'Mission terminée' : 'Révisé aujourd’hui'}</h2><p>${quoiFaire(apres)}</p><div class="rang">${apres}<button data-a="jouer" data-v="">${ic('revoir')}${m ? 'Refaire la mission' : 'Pratiquer de nouveau'}</button></div></section>` : `<section class="carte grand"><h2>${ic('tout')}${m ? 'Faire toute la mission' : 'Pratiquer tout le thème'}</h2><p>Répondez à ${nb} question${nb > 1 ? 's mélangées' : ''}.</p><button data-a="jouer" data-v="">${ic('jouer')}${p.vu && !m ? 'Continuer' : 'Commencer'}</button></section>`}
      ${pts.length > 1 ? `<p class="ou">ou</p><section class="carte partie"><h2>${ic('partie')}Pratiquer une seule partie</h2><p>${m ? 'Voici les parties de la mission.' : 'Voici les parties du thème.'} Choisissez une partie.</p><div class="parties">${pts.map(s =>
        `<button data-a="jouer" data-v="${s}">${ic('jouer')}<b>${POINTS[s].nom}</b><span class="doux">${avancement(C.progres(qs.filter(x => x.s === s), ts.filter(t => t.s === s)))}</span></button>`).join('')}</div></section>` : ''}</div>`;
    },

    serie: () => {
      const s = S.serie, q = s.file[s.k], total = s.file.length;
      const tete = `<div class="avance"><button data-a="arreter">${ic('arreter')}Arrêter</button><div class="barre"><i style="width:${100 * s.k / total}%"></i></div><span>${s.k + 1} / ${total}</span></div>`;
      const ecouter = 'speechSynthesis' in window && q.o !== false && (q.o || q.t === 'carte' || /\p{L}/u.test(q.q || '')) ? `<button data-a="ecouter">${ic('ecouter')}Écouter</button>` : '';
      const enonce = q.q ? `<p class="enonce ${image(q.q) ? 'dessin' : ''}">${esc(q.q).replace(s.rep && !q.r && q.b.endsWith('’') ? '___ ' : '___', `<span class="trou${s.rep && !q.r && q.b.endsWith('’') ? ' colle' : ''}">${s.rep && !q.r ? esc(q.b) : '&nbsp;'}</span>`)}</p>` : '';
      let corps;
      if (q.t === 'carte') corps = `<div class="fiche"><p class="enonce">${esc(q.q)}</p>${s.verso ? `<p class="amorce">${esc(q.a)}</p>${s.exemple ? `<p>${esc(q.b)}</p>` : ''}` : ''}</div>
        ${s.verso ? `<div class="rang">${s.exemple ? '' : `<button data-a="exemple">${ic('exemple')}Voir un exemple</button>`}${ecouter}</div><p class="consigne" style="margin-top:18px">Répondre à voix haute, c’était…</p><div class="rang"><button class="p" data-a="auto" data-v="facile">${ic('facile')}Facile</button><button data-a="auto" data-v="revoir">${ic('revoir')}À revoir</button></div>`
          : `<p class="consigne">${ic('carte')}Répondez à voix haute, puis tournez la carte.</p><div class="rang"><button class="p" data-a="verso">${ic('tourner')}Tourner la carte</button>${ecouter}</div>`}`;
      else if (q.t === 'assoc') corps = `<div class="paires" style="--n:${q.p.length}"><div>${s.g.map(i => `<button data-a="gauche" data-v="${i}" id="g${i}" ${s.faits.includes(i) ? 'disabled class="bon"' : s.sel === i ? 'class="sel" aria-pressed="true"' : ''}>${esc(q.p[i][0])}</button>`).join('')}</div>
        <div>${s.dr.map(i => `<button data-a="droite" data-v="${i}" id="d${i}" ${s.faits.includes(i) ? 'disabled' : s.selD === i ? 'aria-pressed="true"' : ''} class="${image(q.p[i][1]) ? 'img' : ''} ${s.faits.includes(i) ? 'bon' : s.rate === i ? 'faux' : s.selD === i ? 'sel' : ''}">${esc(q.p[i][1])}</button>`).join('')}</div></div>`;
      else if (q.r) corps = `<form class="ecrire" data-f="ecrire"><input id="rep" aria-label="Votre réponse" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" required value="${esc(s.rep?.texte)}" ${s.rep ? `disabled class="${s.rep.ok ? 'bon' : 'faux'}"` : ''}><button class="p" ${s.rep ? 'hidden' : ''}>${ic('verifier')}Vérifier</button></form>`;
      else corps = `<div class="choix ${q.t === 'trou' ? 'mots' : ''} ${s.opts.every(image) ? 'imgs' : ''}">${s.opts.map((o, i) => `<button data-a="repondre" data-v="${i}" ${s.rep ? 'disabled' : ''} class="${image(o) ? 'img' : ''} ${s.rep ? o === q.b ? 'bon' : o === s.rep.texte ? 'faux' : '' : ''}">${esc(o)}</button>`).join('')}</div>`;
      return `<div class="serie">${tete}${q.t === 'carte' ? '' : `<div class="tete" style="margin:0 0 8px"><p class="consigne">${ic(q.r ? 'ecrit' : q.t)}${esc(q.c)}</p>${ecouter}</div>${enonce}${q.t === 'assoc' ? '<p class="doux">Choisissez à gauche, puis à droite.</p>' : ''}`}${corps}
        ${s.rep ? `<div class="retour ${s.rep.ok ? '' : 'non'}"><p><b>${s.rep.ok ? '✓ Bonne réponse' : '✗ ' + (q.t === 'assoc' ? 'À revoir' : `La bonne réponse : ${esc(q.r ? q.r[0] : q.b)}`)}</b></p><p>${esc(q.x)}</p><button class="p" id="suite" data-a="suite">${ic('jouer')}Continuer</button></div>` : ''}</div>`;
    },

    bilan: () => {
      const s = S.serie, e = moi(), r = s.res, { qs, ts } = matiere(e), rdv = C.rendezVous(s.savoir ? qs.filter(q => q.v === s.savoir && (!s.points.length || s.points.includes(q.s))) : qs, ts);
      const fini = rdv && !rdv.nb && (!s.savoir || s.mission || revu(e, s.savoir)), apres = fini ? suite1(e, s.savoir) : '', prog = s.savoir ? `<button class="${fini ? 'lien' : 'p'}" data-a="retour">${ic('points')}${s.mission ? 'Voir la mission' : fini ? 'Voir le thème' : 'Continuer le thème'}</button>` : '';
      const pr = progresDe(e, s.savoir, s.mission ? s.points : []), plus = e.niveau === s.niveau ? s.plus : 0;
      return `<div class="serie"><h1>Série terminée</h1>${fini ? `<p><span class="neuf vu">${ic('ok')} Révisé aujourd’hui</span></p>` : ''}${s.nb ? `<p class="score">${s.ok1} / ${s.nb}</p><p>bonnes réponses du premier coup</p>` : '<p>✓ Cartes terminées</p>'}
      ${pr.n ? barreProg(s.mission ? 'Ma progression : mission' : s.savoir ? `Ma progression : ${SAVOIRS[s.savoir].nom}` : `Ma progression, niveau ${e.niveau}`, pr, plus) : ''}
      <ul class="liste">${Object.keys(r).map(p => `<li>${r[p][0] === r[p][1] ? '✓' : '↻'} <b>${POINTS[p].nom}</b> : ${r[p][0]} / ${r[p][1]}${r[p][0] === r[p][1] ? '' : rdv && !rdv.nb ? ', à revoir demain' : ', à pratiquer encore'}</li>`).join('')}</ul>
      ${rdv ? `<section class="carte mission rdv">${tuile('agenda', 1)}<div><h2>${rdv.nb ? 'Encore à réviser aujourd’hui' : 'Votre prochaine révision'}</h2>${rdv.nb ? '<p>Continuez maintenant ou plus tard.</p>' : `<p class="jour">${jourRdv(rdv.du)}</p><p>Notez cette date. Revenez ce jour-là.</p>`}</div>${rdv.nb ? `<button data-a="${s.savoir ? 'encore' : 'reviser'}" data-v="">${ic('jouer')}Continuer</button>` : ''}</section>` : ''}
      ${fini ? `<p class="guide" style="margin-top:18px">${quoiFaire(apres)}</p>` : ''}<div class="rang" style="margin-top:18px">${fini ? `${apres}<button data-a="${s.savoir ? 'encore' : 'reprendre'}">${ic('revoir')}Pratiquer de nouveau</button>` : prog}<button ${(fini ? apres : s.savoir) ? '' : 'class="p"'} data-a="accueil">${ic('maison')}Accueil</button>${fini ? prog : ''}</div></div>`;
    },

    prof: () => `<div class="tete"><div class="rang"><h1>Espace enseignant</h1>${VERSION}</div><button data-a="sortir">${ic('quitter')}Quitter</button></div>${DEMO}
      <nav aria-label="Sections">${Object.entries(ONGLETS).map(([k, [n, , i, c]]) => `<button data-a="onglet" data-v="${k}" class="k${c}" ${S.onglet === k ? 'aria-current="page"' : ''}>${ic(i)}${n}</button>`).join('')}</nav>${ONGLETS[S.onglet][1]()}`
  };

  /* ───────── Espace enseignant ───────── */
  const F = { groupe: 'g1', niveau: '', savoir: '', jours: '' }, PLEIN = 'pattern=".*\\S.*" title="Écrivez au moins une lettre ou un chiffre"';
  const opt = (l, v) => l.map(([k, n]) => `<option value="${esc(k)}" ${String(k) === String(v) ? 'selected' : ''}>${esc(n)}</option>`).join('');
  const optGroupes = v => opt(B.groupes.map(g => [g.id, g.code]), v), optNiv = v => opt([1, 2, 3, 4].map(n => [n, 'Niveau ' + n]), v);
  const optSav = (x, n) => opt(Object.keys(SAVOIRS).filter(v => !n || SAVOIRS[v].n[n]).map(v => [v, SAVOIRS[v].nom]), x);
  const filtres = () => `<div class="carte champs"><label>Groupe<select id="f-groupe" data-c="groupe">${opt([['', 'Tous']], F.groupe)}${optGroupes(F.groupe)}</select></label>
    <label>Niveau<select id="f-niveau" data-c="niveau">${opt([['', 'Tous']], F.niveau)}${optNiv(F.niveau)}</select></label>
    <label>Savoir<select id="f-savoir" data-c="savoir">${opt([['', 'Tous']], F.savoir)}${optSav(F.savoir, F.niveau)}</select></label>
    <label>Période<select id="f-jours" data-c="jours">${opt([['', 'Toute la période'], [7, '7 derniers jours'], [30, '30 derniers jours']], F.jours)}</select></label></div>`;
  function donnees() {
    const el = B.eleves.filter(e => (!F.groupe || e.groupe === F.groupe) && (!F.niveau || e.niveau === +F.niveau)).sort((a, b) => a.niveau - b.niveau || a.ini.localeCompare(b.ini, 'fr', { numeric: true }));
    const niv = Object.fromEntries(el.map(e => [e.id, e.niveau])), min = F.jours ? Date.now() - F.jours * 864e5 : 0;
    return { el, ts: B.tentatives.filter(t => niv[t.e] === t.n && t.d >= min && (!F.savoir || t.v === F.savoir)) };
  }
  const classe = m => m.etat === 'peu' ? 'c0' : m.p < 50 ? 'c1' : m.p < C.SEUIL ? 'c2' : m.p < 90 ? 'c3' : 'c4';
  const nomEleve = e => esc(e.ini) + (F.groupe ? '' : ` <span class="doux">${esc(B.groupes.find(g => g.id === e.groupe).code)}</span>`);
  const btEleve = e => `<button class="lien" data-a="fiche" data-v="${e.id}">${nomEleve(e)}</button>`;
  const ligne = (nom, m) => `<div class="lig"><span>${nom}</span><span class="barre ${m.etat}"><i style="width:${m.p ?? 0}%"></i></span><span>${m.n ? m.etat === 'peu' ? 'Peu de réponses' : `${m.p} %, ${m.etat === 'reussi' ? 'réussi' : 'à travailler'}` : 'À commencer'}</span></div>`;
  const lignesSavoirs = (n, ts) => savoirsDe(n).map(v => { const x = ts.filter(t => t.v === v); return `<details><summary>${ligne(SAVOIRS[v].nom, C.maitrise(x))}</summary><div class="sous">${pointsDe(v, n).map(s => ligne(POINTS[s].nom, C.maitrise(x.filter(t => t.s === s)))).join('')}</div></details>`; }).join('');

  const prochain = e => { const { qs, ts } = matiere(e); return C.rendezVous(F.savoir ? qs.filter(q => q.v === F.savoir) : qs, ts); };
  const ONGLETS = {
    accueil: ['Accueil', () => `<section class="carte"><h2>Par où commencer${aide('etapes')}</h2><ol class="etapes">${ETAPES.map(([i, c, t, d, b, o]) => `<li>${tuile(i, c)}<div><b>${t}</b><br><span class="doux">${d}</span></div>
      <div class="rang">${o ? `<button data-a="onglet" data-v="${o}">${ic(i)}${b}</button>` : [1, 2, 3, 4].filter(n => B.eleves.some(e => e.niveau === n)).map(n => `<button data-a="apercu" data-v="${n}" aria-label="Essayer le niveau ${n}">${ic('eleve')}Niveau ${n}</button>`).join('')}</div></li>`).join('')}</ol></section>
      <section class="carte"><h2>Lexique${aide('lexique')}</h2><details class="lexique"><summary>${ic('lexique')}Voir le sens des mots</summary>${LEXIQUE.map(([t, l]) => `<h3>${t}</h3><dl>${l.map(([mot, sens, ex]) => `<div><dt>${mot}</dt><dd>${sens}${ex ? ` <span class="doux">Exemple : ${ex}</span>` : ''}</dd></div>`).join('')}</dl>`).join('')}</details></section>`, 'maison', 0],
    eleves: ['Élèves', () => {
      if (S.fiche) return fiche(B.eleves.find(e => e.id === S.fiche));
      const { el, ts } = donnees(), st = C.stat(ts);
      return `${filtres()}<div class="kpi">${[[new Set(ts.map(t => t.e)).size + ' / ' + el.length, 'élèves actifs'], [ts.length, 'exercices faits'], [P(st.ok), 'réussite'], [P(st.ok1), 'réussis du premier coup'], [st.dur === null ? '—' : st.dur + ' s', 'temps moyen par question']].map(([a, b]) => `<div><b>${a}</b>${b}</div>`).join('')}</div>
      <section class="carte"><div class="tete" style="margin:0"><h2>Résultats par élève${aide('resultats')}</h2><button data-a="copier">${ic('copier')}Copier pour Excel</button></div>
      <p class="doux">Choisissez un élève pour ouvrir sa fiche.</p>
      <div class="defile"><table id="t-eleves"><thead><tr><th>Élève<th>Niveau<th>Exercices<th>Réussite<th>1<sup>er</sup> coup<th>Dernière activité<th>Prochaine révision<th>À travailler</tr></thead><tbody>${el.map(e => {
        const x = ts.filter(t => t.e === e.id), s = C.stat(x), w = savoirsDe(e.niveau).filter(v => C.maitrise(x.filter(t => t.v === v)).etat === 'travail');
        return `<tr><td>${btEleve(e)}<td><select id="n-${e.id}" aria-label="Niveau de ${esc(e.ini)}" data-c="niv" data-v="${e.id}">${optNiv(e.niveau)}</select><td>${s.nb}<td>${P(s.ok)}<td>${P(s.ok1)}<td>${x.length ? date(Math.max(...x.map(t => t.d))) : '—'}<td>${etatRdv(prochain(e))}<td>${w.map(v => SAVOIRS[v].nom).join(', ') || '—'}</tr>`; }).join('')}</tbody></table></div></section>`;
    }, 'eleves', 1],
    points: ['Points difficiles', () => {
      const { el, ts } = donnees(), er = C.erreurs(ts), niveaux = [1, 2, 3, 4].filter(n => el.some(e => e.niveau === n) && (!F.savoir || SAVOIRS[F.savoir].n[n]));
      /* Colonnes : les savoirs du niveau, ou les points du savoir choisi. */
      const cols = n => F.savoir ? pointsDe(F.savoir, n) : savoirsDe(n), nom = k => F.savoir ? POINTS[k].nom : SAVOIRS[k].nom;
      const m = (e, k) => C.maitrise(ts.filter(t => t.e === e.id && (F.savoir ? t.s : t.v) === k));
      const detail = n => {
        const [dn, k] = (S.point || '').split(':'); if (+dn !== n || !cols(n).includes(k)) return '';
        const g = { reussi: [], travail: [], peu: [] }; el.filter(e => e.niveau === n).forEach(e => g[m(e, k).etat].push(e));
        return `<div id="detail" class="detail"><h3>${nom(k)}, niveau ${n}</h3><div class="trois">${[['travail', 'À travailler'], ['reussi', 'Réussi'], ['peu', 'Peu de réponses']].map(([c, t]) => `<div><b>${t} (${g[c].length})</b><div class="puces">${g[c].map(e => `<button data-a="fiche" data-v="${e.id}">${nomEleve(e)}</button>`).join('') || '—'}</div></div>`).join('')}</div>
        <div class="rang" style="margin-top:14px">${g.travail.length && F.groupe ? `<button class="p" data-a="cibler" data-v="${g.travail.map(e => e.id).join(',')}" data-k="${k}">${ic('mission')}Créer une mission pour ${g.travail.length > 1 ? `ces ${g.travail.length} élèves` : 'cet élève'}</button>` : ''}${F.savoir ? '' : `<button data-a="details" data-v="${k}">${ic('points')}Voir les points de ce savoir</button>`}</div></div>`;
      };
      return `${filtres()}<section class="carte"><h2>Réussite par savoir${F.savoir ? ' : ' + SAVOIRS[F.savoir].nom : ''}${aide('chaleur')}</h2>
      ${niveaux.map(n => { const l = el.filter(e => e.niveau === n); return `<h3>Niveau ${n}</h3><div class="defile"><table class="chaleur"><thead><tr><th>${F.savoir ? 'Point' : 'Savoir'}<th>Ensemble${l.map(e => `<th>${btEleve(e)}`).join('')}</tr></thead><tbody>${cols(n).map(k => { const xs = l.map(e => m(e, k)), vus = xs.filter(y => y.etat !== 'peu');
        return `<tr><th><button data-a="point" data-v="${n}:${k}" ${S.point === n + ':' + k ? 'aria-pressed="true"' : ''}>${nom(k)}</button><td class="tot">${P(vus.length ? Math.round(vus.reduce((s, y) => s + y.p, 0) / vus.length) : null)}${xs.map((x, i) => `<td class="${classe(x)}" title="${esc(l[i].ini)}, ${nom(k)} : ${x.n} réponse${x.n > 1 ? 's' : ''}">${x.etat === 'peu' ? '—' : x.p + ' %'}`).join('')}</tr>`; }).join('')}</tbody></table></div>${detail(n)}`; }).join('') || '<p>Aucun élève pour ces filtres.</p>'}
      <div class="legende"><span><i class="c1"></i>Moins de 50 %</span><span><i class="c2"></i>50 à 79 %</span><span><i class="c3"></i>80 à 89 %</span><span><i class="c4"></i>90 % et plus</span><span>— Moins de ${C.MIN} réponses</span></div></section>
      <section class="carte"><h2>Erreurs fréquentes${aide('erreurs')}</h2>${er.length ? `<ul class="liste">${er.map(x => `<li><b>${ERREURS[x.code].nom}</b> : ${x.nb} fois, ${x.el.length} élève${x.el.length > 1 ? 's' : ''}<br><span class="doux">${ERREURS[x.code].regle}</span></li>`).join('')}</ul>` : '<p>Aucune erreur reconnue pour ces filtres.</p>'}</section>`;
    }, 'points', 5],
    missions: ['Missions', () => {
      const M = S.mission ||= { groupe: F.groupe || B.groupes[0].id, savoir: 'imp', points: [], eleves: [] }, el = B.eleves.filter(e => e.groupe === M.groupe && possible({ savoir: M.savoir, points: [] }, e.niveau)).sort((a, b) => a.niveau - b.niveau || a.ini.localeCompare(b.ini, 'fr', { numeric: true }));
      return `${S.avis ? `<p class="retour" role="status">${esc(S.avis)}</p>` : ''}<form class="carte" data-f="mission"><h2>Nouvelle mission${aide('mission')}</h2>
      <div class="champs"><label>Titre<input id="m-titre" required ${PLEIN} maxlength="60" value="${esc(M.titre ?? SAVOIRS[M.savoir].nom)}"></label><label>Savoir<select id="m-savoir" data-c="msavoir">${optSav(M.savoir)}</select></label><label>Groupe<select id="m-groupe" data-c="mgroupe">${optGroupes(M.groupe)}</select></label>
      <label>Nombre de questions<select id="m-nb">${opt([5, 8, 10, 12].map(n => [n, n]), M.nb ?? 8)}</select></label><label>Échéance (facultatif)<input id="m-date" type="date" min="${D.jourLocal(Date.now())}" value="${esc(M.echeance)}"></label></div>
      <label style="margin-top:12px">Message aux élèves (facultatif)<input id="m-msg" maxlength="140" value="${esc(M.msg)}"></label>
      <fieldset style="margin-top:16px"><legend>Points à travailler (aucun choix : tous)</legend><div class="cases">${[...new Set(el.flatMap(e => pointsDe(M.savoir, e.niveau)))].map(s => `<label><input type="checkbox" name="mp" value="${s}" ${M.points.includes(s) ? 'checked' : ''}>${POINTS[s].nom}</label>`).join('')}</div></fieldset>
      <fieldset><legend>Élèves (aucun choix : tous ces élèves)</legend><div class="cases">${el.map(e => `<label><input type="checkbox" name="me" value="${e.id}" ${M.eleves.includes(e.id) ? 'checked' : ''}>${esc(e.ini)}, niveau ${e.niveau}</label>`).join('') || 'Aucun élève de ce groupe ne peut recevoir ce savoir.'}</div></fieldset><p class="err" id="e-mission" role="alert" hidden></p><button class="p">${ic('envoyer')}Envoyer la mission</button></form>
      <section class="carte"><h2>Missions envoyées${aide('envoyees')}</h2><ul class="liste">${B.missions.slice().reverse().map(m => { const f = B.eleves.filter(e => m.eleves.length ? m.eleves.includes(e.id) : e.groupe === m.groupe).map(e => [e, B.series.find(s => s.e === e.id && s.m === m.id)]).filter(([e, s]) => s || possible(m, e.niveau)), v = f;
        return `<li><div class="tete" style="margin:0"><div><b>${esc(m.titre)}</b> <span class="doux">${m.titre === SAVOIRS[m.savoir].nom ? '' : SAVOIRS[m.savoir].nom + ', '}${esc(B.groupes.find(g => g.id === m.groupe).code)}${m.echeance ? `, avant le ${date(m.echeance + 'T12:00')}` : ''}</span></div>${S.sup === m.id ? `<span class="rang">Supprimer la mission?<button data-a="supMissionOui" data-v="${m.id}">${ic('supprimer')}Supprimer</button><button data-a="supNon">${ic('arreter')}Annuler</button></span>` : `<button data-a="sup" data-v="${m.id}">${ic('supprimer')}Supprimer</button>`}</div>
        <p>${f.filter(x => x[1]).length} sur ${v.length} ${v.length > 1 ? 'élèves ont terminé' : 'élève a terminé'}</p><div class="puces">${f.map(([e, s]) => `<span class="puce ${s ? 'bon' : ''}">${esc(e.ini)} ${s ? `✓ ${s.ok1}/${s.nb}` : 'à faire'}</span>`).join('')}</div></li>`; }).join('') || '<li>Aucune mission.</li>'}</ul></section>`;
    }, 'mission', 2],
    programme: ['Programme', () => {
      const g = S.pg ||= F.groupe || B.groupes[0].id, n = S.pn || 1, faits = savoirsDe(n), vus = faits.filter(v => propose(g, v, n)).length, reste = A_CREER[n], tot = x => [1, 2, 3, 4].reduce((s, k) => s + x(k), 0);
      return `<div class="carte"><div class="champs"><label>Niveau<select id="p-niv" data-c="pn">${optNiv(n)}</select></label><label>Groupe<select id="p-groupe" data-c="pg">${optGroupes(g)}</select></label></div>
      <p class="doux" style="margin:12px 0 0">Niveaux 1 à 4 : ${tot(k => savoirsDe(k).length)} savoirs avec exercices, ${tot(k => A_CREER[k].length)} à créer.</p></div>
      <section class="carte"><h2>Avec exercices (${faits.length})${aide('programme')}</h2><p class="doux">Cochez les savoirs que ce groupe voit.</p><label class="tous"><input type="checkbox" id="pv-tous" data-c="proposeTous" ${vus === faits.length ? 'checked' : ''} ${vus && vus < faits.length ? 'data-mixte' : ''}><span><b>Tous les savoirs du niveau ${n}</b><br><span class="doux">${vus} sur ${faits.length} choisi${vus > 1 ? 's' : ''}</span></span></label><ul class="liste">${faits.map(v => `<li class="prog"><label><input type="checkbox" id="pv-${v}" data-c="propose" data-v="${v}" ${propose(g, v, n) ? 'checked' : ''}>${tuileSavoir(v)}<span><b>${SAVOIRS[v].nom}</b><br><span class="doux">${SAVOIRS[v].n[n].ex || SAVOIRS[v].ex} Programme, p. ${[...new Set(Object.values(SAVOIRS[v].n[n].p).flat())].sort((a, b) => a - b).join(', ')}</span>${[[true, 'Ajouté'], [false, 'Retiré']].map(([x, mot]) => { const d = B.eleves.filter(e => e.groupe === g && e.niveau === n && differe(e, v) && voit(e, v) === x); return d.length ? `<br><span class="differe ${x ? '' : 'non'}">${ic(x ? 'ok' : 'arreter')} ${mot} pour ${d.map(e => esc(e.ini)).join(', ')}</span>` : ''; }).join('')}</span></label>
        <button data-a="questions" data-v="${v}">${ic('banque')}Voir les ${QUESTIONS.filter(q => q.v === v && q.n === n).length} questions</button></li>`).join('')}</ul></section>
      <section class="carte"><h2>À créer (${reste.length})${aide('creer')}</h2>${reste.length ? '' : `<p>Tous les savoirs du niveau ${n} ont des exercices.</p>`}<ul class="liste">${reste.map(([nom, ex, p, limite]) => `<li><b>${nom}</b><br><span class="doux">${ex} Programme, p. ${p}${limite ? `<br>Limite : ${limite}.` : ''}</span></li>`).join('')}</ul></section>`;
    }, 'programme', 3],
    banque: ['Banque', () => {
      const n = S.bn || 1, bv = SAVOIRS[S.bv]?.n[n] ? S.bv : '', l = QUESTIONS.filter(q => q.n === n && (!bv || q.v === bv)), et = q => B.retirees.includes(q.id) ? 'retiree' : B.validees.includes(q.id) ? 'validee' : '';
      return `<div class="carte"><div class="champs"><label>Niveau<select id="b-niv" data-c="bn">${optNiv(n)}</select></label><label>Savoir<select id="b-sav" data-c="bv">${opt([['', 'Tous']], bv)}${optSav(bv, n)}</select></label><p style="margin:0">${l.filter(q => et(q) === 'validee').length} approuvées sur ${l.length}</p></div></div>
      <section class="carte"><h2>Vérifier les questions${aide('banque')}</h2><ul class="liste">${l.map(q => `<li class="q"><p class="doux">${SAVOIRS[q.v].nom} · ${POINTS[q.s].nom} · ${TYPES[q.t]} · ${esc(q.i)} · Programme, p. ${[].concat(SAVOIRS[q.v].n[q.n].p[q.s]).join(', ')}</p><p>${q.c ? esc(q.c) + ' ' : ''}<b>${esc(q.q || '')}</b></p>
        <p>${q.p ? q.p.map(p => esc(p.join(' → '))).join(' · ') : q.t === 'carte' ? `Amorce : ${esc(q.a)}<br>Exemple : ${esc(q.b)}` : `✓ ${esc(q.r ? q.r.join(' ou ') : q.b)}${q.m ? ' &nbsp; ✗ ' + q.m.map(m => esc(m[0])).join(' ✗ ') : ''}`}${q.x ? `<br><span class="doux">Explication pour l’élève : ${esc(q.x)}</span>` : ''}</p>
        <label style="max-width:220px"><select id="q-${q.id}" aria-label="État de la question" data-c="etat" data-v="${q.id}">${opt([['', 'À vérifier'], ['validee', 'Approuvée'], ['retiree', 'Retirée']], et(q))}</select></label></li>`).join('')}</ul></section>`;
    }, 'banque', 4],
    groupes: ['Groupes', () => `
      ${S.avis ? `<p class="retour" role="status">${esc(S.avis)}</p>` : ''}
      <form class="carte" data-f="ajout"><h2>Ajouter un élève${aide('ajout')}</h2><div class="champs"><label>Groupe<select id="a-groupe">${optGroupes(F.groupe || B.groupes[0].id)}</select></label><label>Initiales<input id="a-ini" required pattern="[A-Za-zÀ-ÿ]{1,4}" maxlength="4" autocomplete="off" title="1 à 4 lettres"></label>
      <label>Niveau<select id="a-niv">${optNiv(1)}</select></label><label>Code à 4 chiffres<input id="a-nip" required pattern="[0-9]{4}" maxlength="4" inputmode="numeric" autocomplete="off" title="4 chiffres"></label><button class="p">${ic('ajouter')}Ajouter l’élève</button></div>
      <p class="doux" style="margin:12px 0 0">N’inscrivez aucun nom.</p></form>
      ${B.groupes.map(g => `<section class="carte"><h2>${esc(g.nom)} <span class="doux">${esc(g.code)}</span></h2><ul class="liste">${B.eleves.filter(e => e.groupe === g.id).map(e => `<li class="tete" style="margin:0"><span><b>${esc(e.ini)}</b>, niveau ${e.niveau}</span>
        ${S.nip === e.id ? `<form class="rang" data-f="nip" data-v="${e.id}"><input id="nip" style="width:130px" aria-label="Nouveau code à 4 chiffres" placeholder="4 chiffres" required pattern="[0-9]{4}" maxlength="4" inputmode="numeric" autocomplete="off"><button class="p">${ic('verifier')}Enregistrer le code</button></form>`
          : S.sup === e.id ? `<span class="rang">Effacer l’élève et ses résultats?<button data-a="supOui" data-v="${e.id}">${ic('supprimer')}Effacer</button><button data-a="supNon">${ic('arreter')}Annuler</button></span>`
          : `<span class="rang"><button data-a="nip" data-v="${e.id}">${ic('code')}Nouveau code</button><button data-a="sup" data-v="${e.id}">${ic('supprimer')}Supprimer</button></span>`}</li>`).join('') || '<li>Aucun élève.</li>'}</ul></section>`).join('')}
      <form class="carte" data-f="groupe"><h2>Créer un groupe${aide('groupe')}</h2><div class="champs"><label>Nom<input id="g-nom" required ${PLEIN} maxlength="40"></label><label>Code du groupe<input id="g-code" required ${PLEIN} maxlength="12" autocomplete="off"></label><button class="p">${ic('groupes')}Créer le groupe</button></div><p class="err" id="e-groupe" role="alert" hidden></p></form>
      <section class="carte"><h2>Démonstration</h2>${S.sup === 'raz' ? `<span class="rang">Effacer tous les essais?<button data-a="raz">${ic('supprimer')}Effacer les essais</button><button data-a="supNon">${ic('arreter')}Annuler</button></span>` : `<button data-a="sup" data-v="raz">${ic('revoir')}Remettre les données de départ</button>`}</section>`, 'groupes', 1]
  };

  function choixSavoirs(e) {
    const l = savoirsDe(e.niveau), nb = l.filter(v => differe(e, v)).length, vus = l.filter(v => voit(e, v)).length;
    return `<section class="carte"><h2>Savoirs que ${esc(e.ini)} voit${aide('choix')}</h2><p>${!vus ? `${esc(e.ini)} ne voit aucun savoir.` : nb ? `${nb} choix différent${nb > 1 ? 's' : ''} de ceux du groupe.` : 'Les mêmes que le groupe.'}</p>
      <div class="rang"><button id="choisir-savoirs" data-a="choisirSavoirs" aria-expanded="${!!S.choix}">${ic(S.choix ? 'arreter' : 'tout')}${S.choix ? 'Fermer la liste' : 'Choisir les savoirs'}</button>${nb ? `<button data-a="commeGroupe" data-v="${e.id}">${ic('retour')}Revenir aux choix du groupe</button>` : ''}</div>
      ${S.choix ? `<p class="doux" style="margin:14px 0 0">Cochez les savoirs que cet élève voit.</p><ul class="liste choix-savoirs">${l.map(v => `<li class="prog"><label><input type="checkbox" id="ve-${v}" data-c="voitEleve" data-v="${v}" ${voit(e, v) ? 'checked' : ''}>${tuileSavoir(v)}<span><b>${SAVOIRS[v].nom}</b>${!differe(e, v) ? '' : `<br><span class="differe ${voit(e, v) ? '' : 'non'}">${ic(voit(e, v) ? 'ok' : 'arreter')} ${voit(e, v) ? 'Ajouté' : 'Retiré'} pour ${esc(e.ini)}</span>`}</span></label></li>`).join('')}</ul>` : ''}</section>`;
  }
  function fiche(e) {
    const tous = B.tentatives.filter(t => t.e === e.id), ts = tous.filter(t => t.n === e.niveau), st = C.stat(ts), er = C.erreurs(ts), rdvs = rdvThemes(e);
    const cartes = ts.filter(t => t.auto), passes = [1, 2, 3, 4].filter(n => n !== e.niveau && tous.some(t => t.n === n));
    const ser = B.series.filter(s => s.e === e.id).sort((a, b) => b.d - a.d).slice(0, 6);
    return `<p><button data-a="fermer">${ic('retour')}Tous les élèves</button></p>
    <section class="carte"><div class="tete"><h2 style="margin:0;font-size:26px">${esc(e.ini)}</h2><label>Niveau<select id="n-${e.id}" data-c="niv" data-v="${e.id}">${optNiv(e.niveau)}</select></label></div>
    <div class="kpi" style="margin:0">${[[st.nb, 'exercices faits'], [P(st.ok), 'réussite'], [P(st.ok1), 'réussis du premier coup'], [st.dur === null ? '—' : st.dur + ' s', 'temps moyen par question']].map(([a, b]) => `<div><b>${a}</b>${b}</div>`).join('')}</div></section>
    ${choixSavoirs(e)}
    <section class="carte"><h2>Savoirs du niveau ${e.niveau}${aide('fiche')}</h2>${lignesSavoirs(e.niveau, ts)}<p style="margin:14px 0 0"><button class="p" data-a="cibler" data-v="${e.id}">${ic('mission')}Créer une mission pour ${esc(e.ini)}</button></p></section>
    <section class="carte"><h2>Dates de révision${aide('revision')}</h2>${rdvs.length ? `<div class="defile"><table><thead><tr><th>Savoir<th>Dernière fois<th>Prochaine révision</tr></thead><tbody>${rdvs.map(([v, r]) => `<tr><td>${SAVOIRS[v].nom}<td>${date(r.der)}<td>${etatRdv(r)}</tr>`).join('')}</tbody></table></div>` : '<p>Aucun exercice fait à ce niveau.</p>'}</section>
    <section class="carte"><h2>Erreurs fréquentes${aide('erreurs')}</h2>${er.length ? `<ul class="liste">${er.map(x => `<li><b>${ERREURS[x.code].nom}</b> : ${x.nb} fois<br><span class="doux">${ERREURS[x.code].regle}</span></li>`).join('')}</ul>` : '<p>Aucune erreur reconnue.</p>'}</section>
    <section class="carte"><h2>Cartes à l’oral</h2><p>${cartes.length ? `L’élève s’évalue : ${cartes.filter(t => t.auto === 'facile').length} facile${cartes.filter(t => t.auto === 'facile').length > 1 ? 's' : ''}, ${cartes.filter(t => t.auto === 'revoir').length} à revoir.` : 'Aucune carte faite à ce niveau.'}</p></section>
    <section class="carte"><h2>Dernières séries</h2>${ser.map(s => `<div class="lig"><span>${date(s.d)}, ${s.v ? SAVOIRS[s.v].nom : 'Révision'}${s.m ? ' (mission)' : ''}</span><span class="barre"><i style="width:${C.pct(s.ok1, s.nb) ?? 0}%"></i></span><span>${s.ok1} / ${s.nb}</span></div>`).join('') || '<p>Aucune série terminée.</p>'}</section>
    ${passes.map(n => `<section class="carte"><h2>Historique, niveau ${n}</h2>${lignesSavoirs(n, tous.filter(t => t.n === n))}</section>`).join('')}`;
  }

  /* ───────── Série de questions ───────── */
  async function commencer(savoir, points, nb, mission, revoir) {
    await lire(); const e = B.eleves.find(x => x.id === S.eleve);
    const { qs, ts } = matiere(e), file = revoir === 'jour' ? C.serie(qs.filter(q => ts.some(t => t.q === q.id && auj(t.d))), ts, { niveau: e.niveau }) : revoir ? C.revision(qs, ts) : C.serie(savoir ? actives() : matiere(e).qs, B.tentatives.filter(t => t.e === e.id), { niveau: e.niveau, savoir, points, nb });
    if (!file.length) { annoncer('Aucune question disponible.'); return aller({ vue: 'eleve', avis: 'Cet exercice n’est plus disponible.' }); }
    if (savoir) S.bloc = savoir; S.serie = { plus: 0, file, savoir, points, ici: S.vue, k: 0, niveau: e.niveau, mission, nb: 0, ok1: 0, res: {}, reprises: {} }; preparer(); aller({ vue: 'serie' });
  }
  function preparer() {
    const s = S.serie, q = s.file[s.k]; Object.assign(s, { rep: null, verso: false, exemple: false, t0: Date.now(), fini: false });
    if (q.t === 'assoc') Object.assign(s, { ...C.colonnes(q.p.length), faits: [], sel: null, selD: null, rate: null, fautes: 0 });
    else if (q.m) s.opts = C.melange([q.b, ...q.m.map(m => m[0])]);
  }
  const duree = () => Math.min(300, Math.round((Date.now() - S.serie.t0) / 1000));
  async function noter(texte, { ok, err }) {
    const s = S.serie, q = s.file[s.k]; if (s.rep) return; s.rep = { texte, ok };
    if (q.id in s.reprises) { if (ok) await ecrire.reprise(s.reprises[q.id]); }
    else {
      if (ok && !B.tentatives.some(t => t.e === S.eleve && t.q === q.id && t.ok1)) s.plus++;
      const id = await ecrire.tentative({ e: S.eleve, q: q.id, n: q.n, v: q.v, s: q.s, dur: duree(), ok1: ok, ok: ok || q.t === 'assoc', ...(err ? { err } : {}) });
      s.nb++; if (ok) s.ok1++; const r = s.res[q.s] ||= [0, 0]; r[1]++; if (ok) r[0]++;
      if (!ok && q.t !== 'assoc') { s.reprises[q.id] = id; s.file.push(q); }
    }
    annoncer(ok ? 'Bonne réponse' : 'À revoir'); await dessiner(true); $('#suite')?.focus();
  }
  async function suite() {
    const s = S.serie; if (s.fini) return; s.fini = true;
    if (++s.k < s.file.length) { preparer(); return dessiner(); }
    await ecrire.fin({ e: S.eleve, nb: s.nb, ok1: s.ok1, v: s.savoir, p: s.points, m: s.mission || null }); aller({ vue: 'bilan' });
  }
  function annoncer(t) { $('#annonce').textContent = ''; setTimeout(() => { $('#annonce').textContent = t; }, 30); }
  const erreur = (id, t) => { const p = $(id); p.textContent = t; p.hidden = false; };
  const entrerEleve = async (g, i, n) => { const r = await D.connexionEleve(g, i, n); if (r.erreur) return erreur('#e-eleve', r.erreur); aller({ vue: 'eleve', eleve: r.eleve.id, mi: null, avis: null }); };
  const entrerProf = async n => { const r = await D.connexionEnseignant(n); if (r.erreur) return erreur('#e-prof', r.erreur); aller({ vue: 'prof', onglet: 'accueil', fiche: null, point: null }); };

  actions = {
    essai: v => entrerEleve('FRAN-1', v, '1234'), essaiProf: () => entrerProf('0000'),
    sortir: () => { S = S.prof ? { vue: 'prof', onglet: 'accueil' } : { vue: 'entree' }; dessiner(); },
    modifs: () => $('#modifs').showModal(),
    apercu: v => aller({ vue: 'eleve', eleve: B.eleves.find(e => e.niveau === +v).id, prof: { t: [], s: [] }, mi: null, avis: null }),
    aide: (v, b) => {
      const ouvert = b.getAttribute('aria-expanded') === 'true'; fermerAide(); if (ouvert) return;
      const u = $('#bulle'), r = b.getBoundingClientRect(); u.innerHTML = `<b>${AIDE[v][0]}</b><p>${AIDE[v][1]}</p>`; insecables(u); u.hidden = false; b.setAttribute('aria-expanded', 'true');
      u.style.left = Math.max(12, Math.min(r.left - 20, document.documentElement.clientWidth - u.offsetWidth - 12)) + scrollX + 'px';
      u.style.top = (r.bottom + 10 + u.offsetHeight > innerHeight && r.top > u.offsetHeight + 10 ? r.top - u.offsetHeight - 10 : r.bottom + 10) + scrollY + 'px';
    }, accueil: () => aller({ vue: 'eleve', avis: null }), arreter: () => { window.speechSynthesis?.cancel(); aller({ vue: S.serie.savoir ? 'bloc' : S.serie.ici === 'niveau' ? 'niveau' : 'eleve' }); },
    agenda: () => aller({ vue: 'agenda' }), reviser: () => commencer('', [], 10, null, true), reprendre: () => commencer('', [], 10, null, 'jour'),
    niveau: () => aller({ vue: 'niveau', mi: null }), toutNiveau: () => commencer('', [], 10), ouvrirMission: async v => { await lire(); return aller({ vue: 'bloc', mi: v, avis: null, bloc: B.missions.find(m => m.id === v)?.savoir }); }, encore: () => commencer(S.bloc, S.serie.points, 10),
    bloc: v => aller({ vue: 'bloc', bloc: v, mi: null }), retour: () => aller({ vue: 'bloc' }),
    jouer: v => { const m = !v && B.missions.find(x => x.id === S.mi), n = moi().niveau; return !m ? commencer(S.bloc, v ? [v] : [], v ? 6 : 10) : commencer(m.savoir, m.points.filter(p => pointsDe(m.savoir, n).includes(p)), m.nb, m.id); },
    repondre: v => { const s = S.serie, t = s.opts[v]; return noter(t, C.corriger(s.file[s.k], t)); }, suite,
    gauche: v => { const s = S.serie; s.sel = +v; s.rate = null; if (s.selD === null) return dessiner(true); const d = s.selD; s.selD = null; return actions.droite(d); },
    droite: async v => {
      const s = S.serie, q = s.file[s.k], i = +v; if (s.sel === null) { s.selD = i; s.rate = null; return dessiner(true); }
      if (s.sel === i) { s.faits.push(i); s.sel = s.rate = null; if (s.faits.length === q.p.length) return noter('', { ok: !s.fautes, err: s.fautes ? C.errAssoc(q) : undefined }); } else { s.fautes++; s.rate = i; annoncer('Essayez encore.'); }
      dessiner(true);
    },
    verso: () => { S.serie.verso = true; dessiner(true); }, exemple: () => { S.serie.exemple = true; dessiner(true); },
    auto: async v => { const s = S.serie, q = s.file[s.k]; if (s.fini) return; await ecrire.tentative({ e: S.eleve, q: q.id, n: q.n, v: q.v, s: q.s, dur: duree(), auto: v }); suite(); },
    ecouter: () => { const s = S.serie, q = s.file[s.k]; dire(q.t === 'carte' ? !s.verso ? q.q : s.exemple ? q.b : q.a : q.o ? [q.q, ...(q.t === 'assoc' ? [...s.g.map(i => q.p[i][0]), ...s.dr.map(i => q.p[i][1])] : s.opts)].filter(Boolean).join(' ') : s.rep && q.q.includes('___') && !q.r ? q.q.replace(q.b.endsWith('’') ? '___ ' : '___', q.b) : q.q); },
    onglet: v => aller({ onglet: v, fiche: null, point: null, avis: null, nip: null, sup: null, mission: null }), fiche: v => aller({ onglet: 'eleves', fiche: v, choix: false }), choisirSavoirs: () => { S.choix = !S.choix; return dessiner(true); }, commeGroupe: async id => { await D.commeGroupe(id, B.eleves.find(e => e.id === id).niveau); annoncer('Choix du groupe'); await dessiner(true); $('#choisir-savoirs')?.focus(); }, fermer: () => aller({ fiche: null }),
    point: async v => { S.point = S.point === v ? null : v; await dessiner(true); $('#detail')?.scrollIntoView({ block: 'nearest' }); },
    questions: v => aller({ onglet: 'banque', bn: S.pn || 1, bv: v }),
    details: v => { F.savoir = v; S.point = null; dessiner(); },
    cibler: (v, b) => {
      const ids = v.split(','), e = B.eleves.find(x => x.id === ids[0]), k = b.dataset.k, faible = () => { const x = savoirsDe(e.niveau).map(s => [s, C.maitrise(B.tentatives.filter(t => t.e === e.id && t.n === e.niveau && t.v === s))]).filter(y => y[1].etat === 'travail').sort((a, b) => a[1].p - b[1].p); return x.length ? x[0][0] : savoirsDe(e.niveau)[0]; }, savoir = !k ? faible() : F.savoir || k;
      aller({ onglet: 'missions', mission: { groupe: e.groupe, eleves: ids, savoir, points: k && F.savoir ? [k] : [] }, fiche: null });
    },
    supMissionOui: async v => { await D.supprimerMission(v); S.sup = null; dessiner(true); },
    nip: v => { S.nip = v; S.sup = null; dessiner(true).then(() => $('#nip').focus()); }, sup: v => { S.sup = v; S.nip = null; dessiner(true); }, supNon: () => { S.sup = null; dessiner(true); },
    supOui: async v => { await D.supprimerEleve(v); S.sup = null; S.avis = 'Élève supprimé.'; dessiner(); },
    raz: async () => { await D.reinitialiser(); Object.assign(F, { groupe: 'g1', niveau: '', savoir: '', jours: '' }); Object.assign(S, { sup: null, mission: null, pg: null, point: null }); S.avis = 'Données de départ remises.'; dessiner(); },
    copier: async (_, b) => {
      const t = [...$('#t-eleves').rows].map(r => [...r.cells].map(c => c.querySelector('select')?.value ?? c.textContent.replace(/\u00a0/g, ' ').trim()).join('\t')).join('\n');
      try { await navigator.clipboard.writeText(t); b.textContent = 'Copié : collez dans Excel'; } catch { b.textContent = 'Copie refusée par le navigateur'; }
    }
  };
  const memMission = () => { if ($('#m-titre')) Object.assign(S.mission, { titre: $('#m-titre').value, nb: $('#m-nb').value, echeance: $('#m-date').value, msg: $('#m-msg').value, points: [...document.querySelectorAll('[name=mp]:checked')].map(x => x.value), eleves: [...document.querySelectorAll('[name=me]:checked')].map(x => x.value) }); };
  const changements = {
    groupe: v => { F.groupe = v; dessiner(true); }, niveau: v => { F.niveau = v; if (v && F.savoir && !SAVOIRS[F.savoir].n[v]) F.savoir = ''; dessiner(true); }, savoir: v => { F.savoir = v; S.point = null; dessiner(true); },
    pn: v => { S.pn = +v; dessiner(true); }, pg: v => { S.pg = v; dessiner(true); }, propose: async (_, v, el) => { await D.proposerSavoir(S.pg, v, S.pn || 1, el.checked); dessiner(true); },
    proposeTous: async (_, v, el) => { const n = S.pn || 1, oui = el.checked; for (const x of savoirsDe(n)) await D.proposerSavoir(S.pg, x, n, oui); annoncer(oui ? 'Tous les savoirs sont choisis' : 'Aucun savoir choisi'); dessiner(true); },
    voitEleve: async (_, v, el) => { const e = B.eleves.find(x => x.id === S.fiche); await D.choisirPourEleve(e.id, v, e.niveau, el.checked); dessiner(true); },
    bv: v => { S.bv = v; dessiner(); }, msavoir: v => { memMission(); const M = S.mission; if (M.titre === SAVOIRS[M.savoir].nom) M.titre = SAVOIRS[v].nom; M.savoir = v; M.points = []; M.eleves = M.eleves.filter(i => SAVOIRS[v].n[B.eleves.find(e => e.id === i).niveau]); dessiner(true); }, jours: v => { F.jours = v; dessiner(true); },
    niv: async (v, id) => { await D.changerNiveau(id, +v); annoncer('Niveau changé'); dessiner(true); }, bn: v => { S.bn = +v; dessiner(); },
    etat: async (v, id) => { await D.etatQuestion(id, v); dessiner(true); }, mgroupe: v => { memMission(); S.mission.groupe = v; S.mission.eleves = []; dessiner(true); }
  };
  const formulaires = {
    eleve: () => entrerEleve($('#c-groupe').value, $('#c-ini').value, $('#c-nip').value), prof: () => entrerProf($('#c-prof').value),
    ecrire: () => { const t = $('#rep').value; if (t.trim()) noter(t, C.corriger(S.serie.file[S.serie.k], t)); },
    mission: async () => {
      memMission(); const M = S.mission, groupe = B.eleves.filter(e => e.groupe === M.groupe), offerts = groupe.filter(e => SAVOIRS[M.savoir].n[e.niveau]), vises = M.eleves.length ? offerts.filter(e => M.eleves.includes(e.id)) : offerts;
      if (!vises.length) return erreur('#e-mission', 'Aucun élève de ce groupe ne peut recevoir ce savoir.');
      const sans = vises.filter(e => !possible(M, e.niveau));
      if (sans.length) return erreur('#e-mission', `Ces points ne sont pas au programme du niveau de : ${sans.map(e => e.ini).join(', ')}. Ajoutez un point ou retirez ces élèves.`);
      M.titre = M.titre.trim(); await D.ajouterMission({ titre: M.titre, groupe: M.groupe, savoir: M.savoir, points: M.points, nb: +M.nb, echeance: M.echeance, eleves: vises.length === groupe.length ? [] : vises.map(e => e.id), msg: M.msg }); S.mission = null; S.avis = `Mission envoyée : ${M.titre}.`; dessiner();
    },
    ajout: async () => { const n = $('#a-nip').value, e = await D.ajouterEleve($('#a-groupe').value, $('#a-ini').value, +$('#a-niv').value, n); S.avis = `Élève ajouté. Initiales : ${e.ini}. Code : ${n}.`; dessiner(); },
    nip: async v => { const n = $('#nip').value, e = B.eleves.find(x => x.id === v); await D.nouveauNip(v, n); S.nip = null; S.avis = `Nouveau code de ${e.ini} : ${n}.`; dessiner(); },
    groupe: async () => { const r = await D.ajouterGroupe($('#g-nom').value, $('#g-code').value); if (r.erreur) return erreur('#e-groupe', r.erreur); S.avis = 'Groupe créé.'; dessiner(); }
  };
  app.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) actions[b.dataset.a](b.dataset.v, b); });
  app.addEventListener('change', e => { const c = e.target.dataset.c; if (c) changements[c](e.target.value, e.target.dataset.v, e.target); });
  /* Un double clic n'envoie qu'une fois : le formulaire redessiné est ignoré un court moment. */
  let envoi = 0;
  app.addEventListener('submit', async e => {
    e.preventDefault(); const f = e.target.dataset.f, seul = ['mission', 'ajout', 'groupe'].includes(f);
    if (seul && Date.now() - envoi < 600) return; if (seul) envoi = Date.now();
    await formulaires[f](e.target.dataset.v);
  });
  document.addEventListener('click', e => { if (!e.target.closest('.aide, #bulle')) fermerAide(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') fermerAide(); });
  dessiner();
}
