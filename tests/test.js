/* node tests/test.js : banque, calculs, puis parcours complet dans un navigateur (Playwright). */
const assert = require('assert'), path = require('path'), fs = require('fs'), C = require('../js/calcul.js'), lireJs = f => fs.readFileSync(path.join(__dirname, '../js', f), 'utf8');
const { QUESTIONS, POINTS, SAVOIRS, ERREURS } = new Function(lireJs('questions.js') + lireJs('questions-savoirs.js').replace(/if \(typeof module.*/, '') + ';return { QUESTIONS, POINTS, SAVOIRS, ERREURS };')();
assert.equal(new Set(QUESTIONS.map(q => q.id)).size, QUESTIONS.length);
for (const q of QUESTIONS) {
  assert(POINTS[q.s] && SAVOIRS[q.v]?.n[q.n]?.p[q.s], q.id + ' : point hors programme'); assert(q.i, q.id);
  if (q.t === 'assoc') assert(ERREURS[C.errAssoc(q)] && new Set(q.p.map(p => p[0])).size === q.p.length && new Set(q.p.map(p => p[1])).size === q.p.length, q.id);
  else if (q.t === 'carte') assert(q.a && q.b, q.id);
  else if (q.r) { q.r.forEach(r => assert(C.corriger(q, r).ok, q.id)); for (const [k, v] of Object.entries(q.er)) { const c = C.corriger(q, k); assert(ERREURS[v] && !c.ok && c.err === v, q.id + ' ' + k); } }
  else { assert(C.corriger(q, q.b).ok); q.m.forEach(m => { assert(ERREURS[m[1]] && m[0] !== q.b, q.id); assert.equal(C.corriger(q, m[0]).err, m[1]); }); }
  if (q.t === 'trou') assert(q.q.includes('___'), q.id);
}
/* Langue (docs/langue.md) : pas d'espace devant ? ! ; et apostrophe courbe. */
for (const f of ['questions.js', 'questions-savoirs.js', 'programme.js', 'aide.js', 'apropos.js']) for (const [, t] of lireJs(f).replace(/\/\*[^]*?\*\//g, '').matchAll(/'((?:[^'\\\n]|\\.)*)'/g)) { assert(!/\p{L}\*{0,2} [?!;]/u.test(t), 'espace en trop : ' + t); assert(!/[cdjlmnst]\\'\p{L}{3}/iu.test(t), 'apostrophe droite : ' + t); }
for (const v in SAVOIRS) for (const n in SAVOIRS[v].n) for (const s in SAVOIRS[v].n[n].p) assert(QUESTIONS.some(q => q.v === v && q.n === +n && q.s === s && q.t !== 'carte'), `${v} niveau ${n} ${s} : aucune question`);
/* Programme : chaque page citée se trouve dans la partie « savoirs » du bon niveau. */
const PAGES = { 1: [38, 45], 2: [59, 69], 3: [83, 97], 4: [114, 125] }, { A_CREER } = new Function(lireJs('programme.js') + ';return { A_CREER };')();
const verifPage = (n, p, nom) => String(p).split(',').forEach(x => assert(+x >= PAGES[n][0] && +x <= PAGES[n][1], `${nom}, niveau ${n} : page ${x} hors du niveau`));
for (const v in SAVOIRS) for (const n in SAVOIRS[v].n) Object.values(SAVOIRS[v].n[n].p).flat().forEach(p => verifPage(n, p, v));
for (const n in A_CREER) A_CREER[n].forEach(([nom, , p]) => verifPage(n, p, nom));
assert(!SAVOIRS.cod.n[1] && !SAVOIRS.cod.n[2] && !SAVOIRS.dem.n[2], 'pronoms compléments et démonstratifs : à partir du niveau 3');
assert(C.corriger({ r: ['lave-toi'], er: {} }, ' Lave‑toi! ').ok);
assert.equal(C.maitrise([{ ok1: true, d: 1 }]).etat, 'peu');
for (const n of [1, 2, 3, 4]) { const s = C.serie(QUESTIONS, [], { niveau: n }); assert(s.length === 10 && s.every(q => q.n === n)); }

/* Association : colonnes complètes, jamais une réponse en face de son mot. */
assert.deepEqual(C.progres([{ id: 'a' }, { id: 'b' }, { id: 'c', t: 'carte' }], [{ q: 'a', d: 1, ok1: true }, { q: 'a', d: 2, ok1: false }, { q: 'b', d: 3, ok1: false }]), { n: 1, total: 2, p: 50, vu: true }, 'la progression ne recule pas après une erreur');
for (const q of QUESTIONS.filter(q => q.p)) for (let i = 0; i < 100; i++) { const { g, dr } = C.colonnes(q.p.length), tri = x => x.slice().sort((a, b) => a - b), tous = q.p.map((_, k) => k); assert.deepEqual([tri(g), tri(dr)], [tous, tous]); assert(g.every((x, k) => x !== dr[k]), 'réponse en face : ' + q.id); }
assert(new Set(Array.from({ length: 200 }, () => C.colonnes(4).dr.join())).size > 12, 'ordre varié');

/* Répétition espacée : 1, 3, 7… jours ; une erreur ramène au lendemain ; trop tôt, la date ne bouge pas. */
{
  const J = n => new Date(2026, 11, 20 + n, 14).getTime(), r = (...l) => { const x = C.rappels(l.map(([n, ok1]) => ({ q: 'a', d: J(n), ok1 }))).a; return Math.round((x.du - C.jour(J(0))) / 864e5); };
  assert.deepEqual([r([0, true]), r([0, false]), r([0, true], [0, true]), r([0, true], [1, true]), r([0, true], [2, true]), r([0, true], [1, true], [4, true]), r([0, true], [1, true], [2, true]), r([0, true], [1, true], [4, false])], [1, 1, 1, 4, 5, 11, 4, 5]);
  const deux = QUESTIONS.filter(q => q.n === 1 && q.t !== 'carte').slice(0, 2), t = [{ q: deux[0].id, d: J(0), ok1: true }];
  assert.equal(C.revision(deux, t, { quand: J(0) }).length, 0); assert.deepEqual(C.revision(deux, t, { quand: new Date(2026, 11, 21, 7).getTime() }), [deux[0]]); assert.equal(C.rendezVous(deux, []), null);
}

/* Icônes et aide : chaque savoir a son image ; le journal suit la version affichée. */
const { ICONES, AIDE, MODIFS } = new Function(lireJs('icones.js') + lireJs('aide.js') + ';return { ICONES, AIDE, MODIFS };')(), app = lireJs('app.js');
for (const v in SAVOIRS) assert(ICONES[v] && new RegExp(`FAMILLE = .*\\b${v}: [1-4]`).test(app), v + ' : icône ou couleur absente');
for (const [, k] of app.matchAll(/\baide\('(\w+)'\)/g)) assert(AIDE[k], k + ' : aide absente');
const version = MODIFS[0][0]; assert.match(version, /^\d+\.\d\d$/);
assert.equal(/## Versions\s+- \*\*([\d.]+)\*\*/.exec(lireJs('../docs/suivi.md'))?.[1], version, 'journal des versions à jour');

(async () => {
  const { chromium } = require('playwright'), nav = await chromium.launch(), cap = process.argv[2];
  const url = 'file://' + path.resolve(__dirname, '../index.html'), errs = [];
  const nouvelle = async (o) => { const p = await (await nav.newContext(o)).newPage(); p.setDefaultTimeout(10000); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text())); await p.goto(url); await p.waitForSelector('form'); return p; };
  const large = async (p, nom) => { const d = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); assert(d <= 0, `${nom} déborde de ${d} px`); if (cap) await p.screenshot({ path: `${cap}/${nom}.png`, fullPage: true }); };

  /* Une série complète de chaque thème, à chaque niveau ; une erreur volontaire revient à la fin.
     Les thèmes sont indépendants : chaque niveau est réparti sur PAGES_ELEVE pages, en même temps. */
  const PAGES_ELEVE = 2, vusNiv = [1, 2, 3, 4].map(() => new Set()), faits = [];
  const eleves = ['AB1', 'ML1', 'ML2', 'YT1'].flatMap((ini, k) => Array.from({ length: PAGES_ELEVE }, (_, part) => [ini, k, part])).map(async ([ini, k, part]) => {
    const p = await nouvelle({ viewport: { width: 390, height: 844 } }); await p.click(`text=Élève, niveau ${k + 1}`); await p.waitForSelector('.afaire'); await large(p, `eleve-n${k + 1}`); assert.equal(await p.locator('.themes').count(), 0, 'accueil : pas de liste de thèmes'); assert.match(await p.textContent('.progres'), new RegExp(`niveau ${k + 1}\\s*\\d+ questions? réussies? sur \\d+`));
    assert.equal(new Set(await p.$$eval('.quoi', b => b.map(x => Math.round(x.getBoundingClientRect().left)))).size, 1, 'cartes de l’accueil alignées'); await p.click('[data-a=niveau]'); await p.waitForSelector('.themes'); await large(p, `niveau-n${k + 1}`);
    const vus = vusNiv[k];
    const blocs = await p.$$eval('[data-a=bloc]', b => b.map(x => x.dataset.v)); assert.deepEqual(blocs, Object.keys(SAVOIRS).filter(v => SAVOIRS[v].n[k + 1]), 'blocs du niveau seulement');
    for (const v of blocs.filter((_, i) => i % PAGES_ELEVE === part)) {
    await p.click(`[data-a=bloc][data-v=${v}]`); await p.waitForSelector('.retenir'); await large(p, `bloc-${v}${k + 1}`); assert.equal(await p.locator('.progres .barre').count(), 1); assert.equal(await p.locator('.partie').count(), Object.keys(SAVOIRS[v].n[k + 1].p).length > 1 ? 1 : 0, 'tout ou une partie');
    await p.click('.grand button'); let faute = false, vues = 0;
    for (let g = 0; g < 40; g++) {
      await p.waitForSelector('.avance, h1'); if (await p.$('h1')) break; vues++;
      const q = await p.evaluate(() => { const t = document.querySelector('.avance span').textContent.split(' ')[0]; return t; });
      const txt = await p.evaluate(() => [document.querySelector('.consigne')?.textContent.replace(/\s/g, ' '), (document.querySelector('.enonce')?.textContent || '').replace(/\s+/g, ' ')]);
      const type = await p.evaluate(() => document.querySelector('.fiche') ? 'carte' : document.querySelector('.paires') ? 'assoc' : document.querySelector('.ecrire') ? 'ecrit' : 'choix');
      if (!vus.has(type)) { vus.add(type); await large(p, `n${k + 1}-${type}`); }
      if (type === 'carte') { await p.click('text=Tourner la carte'); await p.click('text=Voir un exemple'); await p.click('[data-v=facile]'); }
      else if (type === 'assoc') {
        const g1 = await p.$$eval('[data-a=gauche]', b => b.map(x => x.dataset.v)); for (const v of g1) { await p.click('#g' + v); await p.waitForSelector(`#g${v}.sel`); await p.click('#d' + v); await p.waitForSelector(`#g${v}.bon`); }
      } else {
        const o = await p.$$eval('.choix button', b => b.map(x => x.textContent.replace(/\s/g, ' ')));
        const cand = QUESTIONS.filter(x => x.n === k + 1 && x.v === v && x.c === txt[0] && (x.q || '').replace('___', '\u00a0').replace(/\s+/g, ' ') === txt[1] && (type === 'ecrit' ? x.r : x.b && x.m && o.includes(x.b) && x.m.every(m => o.includes(m[0]))));
        assert.equal(cand.length, 1, JSON.stringify(txt)); const x = cand[0], rate = !faute; faute = true;
        if (type === 'ecrit') { await p.fill('#rep', rate ? Object.keys(x.er)[0] : x.r[0]); await p.click('text=Vérifier'); }
        else await p.click(`.choix button >> nth=${o.indexOf(rate ? x.m[0][0] : x.b)}`);
        await p.waitForSelector(rate ? '.retour.non' : '.retour:not(.non)'); if (rate) await large(p, `n${k + 1}-erreur`);
        if (type !== 'ecrit' && x.b.endsWith('’') && x.q.includes('___')) { assert(!/’\s/.test(await p.textContent('.enonce')), 'aucune espace après l’apostrophe'); if (cap) await p.screenshot({ path: `${cap}/apostrophe.png` }); }
      }
      if (type !== 'carte') await p.click('#suite');
      await p.waitForFunction(q => !document.querySelector('.avance') || document.querySelector('.avance span').textContent.split(' ')[0] !== q, q);
    }
    const [bon, nb] = (await p.textContent('.score')).split(' / ').map(Number); assert.equal(bon, nb - 1, v); assert(nb >= 4 && vues > nb); if (v === 'imp') await large(p, `bilan-n${k + 1}`);
    const t = await p.evaluate(async ([i, v]) => { const b = await D.lire(), e = b.eleves.find(x => x.ini === i); return b.tentatives.filter(t => t.e === e.id && t.v === v && Date.now() - t.d < 6e4); }, [ini, v]);
    assert.equal(t.filter(x => x.ok1 === false && x.ok && x.err).length, 1, 'erreur reprise et classée');
    await p.click('[data-a=retour]'); await p.waitForSelector('.retenir'); await p.click('[data-a=niveau]'); await p.waitForSelector('[data-a=bloc]'); faits.push(v + (k + 1));
    }
  });

  /* Enseignant : tous les onglets, téléphone et ordinateur. */
  const profs = [['tel', 390], ['ordi', 1280]].map(async ([nom, w]) => {
    const p = await nouvelle({ viewport: { width: w, height: 800 } }); assert.match(await p.textContent('.version'), new RegExp('Version ' + version)); assert.match(await p.textContent('#maj'), /mise à jour\s:\s\d/);
    await p.click('[data-a=modifs]'); assert.equal(await p.locator('#modifs li').count(), Math.min(10, MODIFS.length)); await large(p, 'modifs-' + nom); await p.click('#fermer-modifs'); assert(!await p.isVisible('#modifs')); await large(p, 'entree-' + nom); await p.click('[data-a=essaiProf]'); await p.waitForSelector('.etapes'); await large(p, 'accueil-' + nom);
    /* Bulle d'aide : s'ouvre dans l'écran, se ferme avec Échap ou un clic ailleurs. */
    await p.click('[data-a=aide]'); assert(await p.isVisible('#bulle')); await large(p, 'aide-' + nom); await p.keyboard.press('Escape'); assert(!await p.isVisible('#bulle'));
    await p.click('[data-a=aide]'); await p.click('h1'); assert(!await p.isVisible('#bulle')); await p.click('[data-a=aide]'); await p.click('[data-a=aide]'); assert(!await p.isVisible('#bulle'));
    await p.click('[data-a=apercu][data-v="2"]'); await p.click('[data-a=niveau]'); await p.waitForSelector('[data-v=ponct]'); await p.click('[data-a=accueil]'); await p.click('text=Espace enseignant'); await p.waitForSelector('.etapes');
    await p.click('.lexique summary'); assert(await p.isVisible('.lexique dt >> text=Savoir')); await large(p, 'lexique-' + nom); await p.click('.etapes [data-v=points]'); await p.waitForSelector('.chaleur'); assert.equal(await p.locator('.chaleur').first().locator('tbody tr').count(), Object.keys(SAVOIRS).filter(v => SAVOIRS[v].n[1]).length, 'un savoir par ligne'); assert.equal(await p.locator('.chaleur').count(), 4); assert(!/ [:%»]|« /.test(await p.locator('#app').textContent()), 'espace insécable manquante'); await large(p, 'chaleur-' + nom); if (nom === 'ordi') assert(await p.$$eval('.defile', d => d.every(x => x.scrollWidth <= x.clientWidth)), 'tableau coupé à l’ordinateur');
    await p.click('[data-v="3:cod"]'); await p.waitForSelector('#detail'); await large(p, 'detail-' + nom); await p.click('[data-a=details]'); await p.waitForSelector('[data-v="3:codchoix"]'); assert.equal(await p.locator('.chaleur').count(), 1);
    await p.selectOption('#f-savoir', 'imp'); await p.click('[data-v="4:forme"]'); await p.waitForSelector('#detail'); await large(p, 'points-' + nom);
    await p.click('#detail [data-a=cibler]'); await p.waitForSelector('#m-titre'); assert(await p.$$eval('[name=me]:checked', x => x.length) > 0); await large(p, 'missions-' + nom);
    await p.dblclick('text=Envoyer la mission'); await p.waitForSelector('.retour[role=status]'); await p.waitForTimeout(700); assert.equal(await p.locator('ul [data-a=sup]').count(), 2, 'double clic : une seule mission');
    await p.click('ul [data-a=sup] >> nth=0'); await p.waitForSelector('[data-a=supMissionOui]'); await p.click('[data-a=supNon]'); await p.waitForSelector('[data-a=supMissionOui]', { state: 'detached' });
    /* Point hors niveau refusé. */
    await p.selectOption('#m-savoir', 'cod'); await p.waitForFunction(() => [...document.querySelectorAll('[name=me]')].every(x => x.parentNode.textContent.includes('niveau 3')));
    await p.selectOption('#m-savoir', 'imp'); await p.check('[name=mp][value=pronom]'); await p.click('text=Envoyer la mission'); await p.waitForSelector('#e-mission:not([hidden])');
    await p.click('nav [data-v=programme]'); await p.selectOption('#p-niv', '3'); await p.waitForSelector('#pv-cod'); await large(p, 'programme-' + nom); await p.uncheck('#pv-cod');
    await p.click('text=Quitter'); await p.click('text=Élève, niveau 3'); await p.click('[data-a=niveau]'); await p.waitForSelector('[data-a=bloc]'); assert.equal(await p.locator('[data-v=cod]').count(), 0); assert.equal(await p.locator('[data-v=dem]').count(), 1);
    await p.click('[data-a=accueil]'); await p.click('text=Quitter'); await p.click('[data-a=essaiProf]'); await p.click('nav [data-v=programme]'); await p.click('[data-a=questions]'); await p.waitForSelector('#b-sav');
    for (const o of ['eleves', 'banque', 'groupes']) { await p.click(`nav [data-v=${o}]`); await p.waitForSelector(`nav [data-v=${o}][aria-current]`); await large(p, `${o}-${nom}`); }
    await p.fill('#a-ini', 'ml'); await p.fill('#a-nip', '5678'); await p.click('[data-f=ajout] button.p'); await p.waitForSelector('.retour'); assert.match(await p.textContent('.retour'), /ML3.*5678/);
    await p.click('nav [data-v=eleves]'); await p.selectOption('#n-e0', '2'); await p.waitForFunction(async () => (await D.lire()).eleves[0].niveau === 2);
    await p.click('[data-a=fiche][data-v=e0]'); await p.waitForSelector('text=Historique, niveau 1'); await large(p, 'fiche-' + nom);
    /* Connexion du nouvel élève, puis blocage après 5 mauvais codes. */
    await p.click('text=Quitter'); const entrer = async n => { await p.fill('#c-ini', 'ML3'); await p.fill('#c-nip', n); await p.click('[data-f=eleve] button'); };
    for (let i = 0; i < 5; i++) { await entrer('0001'); await p.waitForSelector('#e-eleve:not([hidden])'); await p.waitForTimeout(30); }
    await entrer('5678'); await p.waitForFunction(() => /Trop d/.test(document.querySelector('#e-eleve').textContent));
  });
  /* Écouter une carte : la question, l'amorce, puis l'exemple. Tableau large : le défilement reste en place après un clic. */
  const ecoute = (async () => {
    const p = await nouvelle({ viewport: { width: 390, height: 844 } }); await p.evaluate(async () => { for (const q of QUESTIONS) if (q.v === 'fprof' && q.t !== 'carte') await D.etatQuestion(q.id, 'retiree'); window.dit = []; speechSynthesis.speak = u => dit.push(u.text); });
    await p.click('[data-a=essaiProf]'); await p.click('[data-a=apercu][data-v="1"]'); await p.click('[data-a=niveau]'); await p.click('[data-a=bloc][data-v=fprof]'); await p.click('.grand button');
    await p.click('[data-a=ecouter]'); await p.click('[data-a=verso]'); await p.click('[data-a=ecouter]'); await p.click('[data-a=exemple]'); await p.click('[data-a=ecouter]');
    const q = QUESTIONS.find(x => x.id === 'fprof1-8'); const mots = x => x.replace(/[^\p{L}]/gu, ''); assert.deepEqual((await p.evaluate(() => dit)).map(mots), [q.q, q.a, q.b].map(mots));
    const p2 = await nouvelle({ viewport: { width: 390, height: 844 } }); await p2.evaluate(async () => { for (let i = 0; i < 12; i++) await D.ajouterEleve('g1', 'ZZ', 1, '1234'); });
    await p2.click('[data-a=essaiProf]'); await p2.click('nav [data-v=points]'); await p2.waitForSelector('.chaleur'); await p2.evaluate(() => { document.querySelector('.defile').scrollLeft = 200; }); await p2.evaluate(() => document.querySelector('[data-v="1:etre"]').click()); await p2.waitForSelector('#detail'); assert.equal(await p2.evaluate(() => document.querySelector('.defile').scrollLeft), 200, 'défilement gardé'); if (cap) await p2.screenshot({ path: `${cap}/chaleur-large.png` });
  })();
  /* Imprimé : toujours sur fond blanc, même en thème sombre. */
  const papier = (async () => { const p = await nouvelle({ colorScheme: 'dark' }), fond = () => p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--fond').trim()); assert.equal(await fond(), '#12171f'); await p.emulateMedia({ media: 'print', colorScheme: 'dark' }); assert.equal(await fond(), '#fff'); })();
  /* Savoirs d'un seul élève : retirer, ajouter malgré le groupe, revenir au groupe ; les autres élèves ne changent pas. */
  const parEleve = (async () => {
    const p = await nouvelle({ viewport: { width: 1280, height: 900 } }), themes = async (ini) => { await p.click('text=Quitter'); await p.fill('#c-ini', ini); await p.fill('#c-nip', '1234'); await p.click('[data-f=eleve] button'); await p.waitForSelector('.afaire'); await p.click('[data-a=niveau]'); await p.waitForSelector('.themes'); const l = await p.$$eval('.themes button', b => b.map(x => x.dataset.v)); await p.click('[data-a=accueil]'); await p.click('text=Quitter'); await p.click('[data-a=essaiProf]'); await p.waitForSelector('nav'); return l; };
    const ouvrir = async () => { await p.click('nav [data-v=eleves]'); await p.click('[data-a=fiche][data-v=e0]'); await p.click('#choisir-savoirs'); await p.waitForSelector('#ve-nb'); };
    await p.click('[data-a=essaiProf]'); await p.click('nav [data-v=programme]'); await p.uncheck('#pv-cest'); await ouvrir(); assert(!await p.isChecked('#ve-cest'), 'suit le groupe'); await p.uncheck('#ve-nb'); await p.waitForSelector('text=Retiré pour AB1'); await p.check('#ve-cest'); await p.waitForSelector('text=Ajouté pour AB1'); await p.waitForSelector('text=2 choix différents de ceux du groupe.'); await large(p, 'choix-eleve'); await p.setViewportSize({ width: 390, height: 844 }); await large(p, 'choix-eleve-tel'); await p.setViewportSize({ width: 1280, height: 900 });
    let l = await themes('AB1'); assert(!l.includes('nb') && l.includes('cest')); l = await themes('LM1'); assert(l.includes('nb') && !l.includes('cest'), 'autre élève inchangé');
    await p.click('nav [data-v=programme]'); await p.waitForSelector('text=Retiré pour AB1'); await large(p, 'choix-programme'); await p.uncheck('#pv-nb'); await p.waitForSelector('text=Retiré pour AB1', { state: 'detached' }); await p.check('#pv-nb'); await p.waitForSelector('text=Retiré pour AB1'); await p.click('#pv-tous'); await p.waitForSelector('text=18 sur 18 choisis'); await p.click('#pv-tous'); await p.waitForSelector('text=Ajouté pour AB1'); await p.click('#pv-tous'); await p.uncheck('#pv-cest'); await p.waitForSelector('text=Ajouté pour AB1'); await p.waitForSelector('text=Retiré pour AB1'); /* choix individuels gardés */
    await ouvrir(); await p.click('[data-a=commeGroupe]'); await p.waitForSelector('text=Les mêmes que le groupe.'); l = await themes('AB1'); assert(l.includes('nb') && !l.includes('cest'));
  })();
  /* Programme : la case du haut choisit ou retire tout le niveau ; les autres niveaux ne changent pas. */
  const toutProgramme = (async () => {
    const p = await nouvelle({ viewport: { width: 1280, height: 900 } }); await p.click('[data-a=essaiProf]'); await p.click('nav [data-v=programme]'); await p.waitForSelector('#pv-tous:checked'); const tous = await p.locator('[data-c=propose]').count(), coches = () => p.locator('[data-c=propose]:checked').count();
    await p.uncheck('#pv-cest'); await p.waitForFunction(() => document.querySelector('#pv-tous').indeterminate); await p.waitForSelector(`text=${tous - 1} sur ${tous} choisis`); await large(p, 'programme-tous'); await p.click('#pv-tous'); await p.waitForSelector(`text=${tous} sur ${tous} choisis`); assert.equal(await coches(), tous);
    await p.click('#pv-tous'); await p.waitForSelector(`text=0 sur ${tous} choisi`); assert.equal(await coches(), 0); assert.equal(await p.evaluate(() => document.activeElement.id), 'pv-tous'); await p.selectOption('#p-niv', '2'); await p.waitForSelector('#pv-tous:checked');
    await p.click('text=Quitter'); await p.click('text=Élève, niveau 1'); await p.waitForSelector('.tete h1'); assert.equal(await p.locator('[data-a=niveau]').count(), 0); await large(p, 'eleve-sans-theme');
  })();
  /* Pratique du jour : une seule partie ou une série arrêtée ne grise pas le thème ; toutes les parties, oui ; tous les thèmes faits : revenir plus tard. */
  const jourFait = (async () => {
    const p = await nouvelle({ viewport: { width: 390, height: 844 } }); await p.evaluate(async () => { for (const m of (await D.lire()).missions) await D.supprimerMission(m.id); await D.ajouterEleve('g1', 'ZZ', 1, '4321'); });
    const faire = (v, parties, fin = true) => p.evaluate(async ([v, parties, fin]) => { const e = (await D.lire()).eleves.find(x => x.ini === 'ZZ1').id; for (const q of QUESTIONS) if (q.n === 1 && q.v === v && (!parties.length || parties.includes(q.s))) await D.ajouterTentative({ e, q: q.id, n: 1, v, s: q.s, dur: 5, ok1: true, ok: true }); if (fin) await D.finSerie({ e, nb: 5, ok1: 5, v, p: parties, m: null }); }, [v, parties, fin]);
    const gris = async () => { await p.click('[data-a=accueil]'); await p.click('[data-a=niveau]'); await p.waitForSelector('.themes'); return p.$$eval('.themes .fait', b => b.map(x => x.dataset.v)); };
    await faire('cest', ['cestsens']); await faire('nb', [], false); await p.fill('#c-ini', 'ZZ1'); await p.fill('#c-nip', '4321'); await p.click('[data-f=eleve] button'); await p.waitForSelector('.afaire'); await p.click('[data-a=niveau]'); await p.waitForSelector('.themes'); assert.equal(await p.locator('.themes .fait').count(), 0, 'une partie ou une série arrêtée');
    await faire('cest', ['cestemp']); assert.deepEqual(await gris(), ['cest'], 'toutes les parties faites');
    for (const v of Object.keys(SAVOIRS).filter(v => SAVOIRS[v].n[1])) await faire(v, []); await gris(); await p.click('[data-a=bloc][data-v=cest]'); await p.waitForSelector('text=Tous les thèmes sont faits.'); assert.equal(await p.locator('.carte.fait .p').count(), 0);
  })();
  /* Défauts trouvés par le testeur : ne doivent pas revenir. */
  const corriges = (async () => {
    const p = await nouvelle({ viewport: { width: 1280, height: 800 } }), nb = () => p.evaluate(async () => { const b = await D.lire(); return b.tentatives.length + b.series.length; }), avant = await nb();
    /* L'essai de l'enseignante n'est pas enregistré, mais la progression bouge pendant l'essai. */
    await p.click('[data-a=essaiProf]'); await p.click('[data-a=apercu][data-v="1"]'); await p.waitForSelector('.demo'); await p.click('[data-a=niveau]'); await p.click('[data-a=bloc][data-v=negp]'); await p.click('.grand button');
    for (let g = 0; g < 30; g++) {
      await p.waitForSelector('.avance, h1'); if (await p.$('h1')) break; const k = await p.textContent('.avance span');
      if (await p.$('[data-a=verso]')) { await p.click('[data-a=verso]'); await p.click('[data-v=facile]'); }
      else if (await p.$('.paires')) { /* droite d'abord */ for (const i of await p.$$eval('[data-a=droite]', b => b.map(x => x.dataset.v))) { await p.click('#d' + i); await p.waitForSelector(`#d${i}.sel`); await p.click('#g' + i); await p.waitForSelector(`#g${i}.bon`); } await p.click('#suite'); }
      else { await p.click('.choix button >> nth=0'); await p.click('#suite'); }
      await p.waitForFunction(k => document.querySelector('.avance span')?.textContent !== k, k);
    }
    await p.click('[data-a=retour]'); await p.waitForSelector('.carte.fait >> text=Pratiquer de nouveau'); assert.equal(await nb(), avant, 'essai non enregistré');
    /* Questions toutes retirées : le bloc disparaît. Initiales tapées avec une espace : acceptées. */
    await p.evaluate(async () => { for (const q of QUESTIONS) if (q.v === 'def') await D.etatQuestion(q.id, 'retiree'); }); await p.click('[data-a=niveau]'); await p.click('[data-a=accueil]'); await p.click('text=Espace enseignant'); await p.waitForSelector('.etapes'); await p.click('text=Quitter');
    await p.fill('#c-ini', 'ml 1'); await p.fill('#c-nip', '1234'); await p.click('[data-f=eleve] button'); await p.click('[data-a=niveau]'); await p.waitForSelector('[data-a=bloc]'); assert.equal(await p.locator('[data-v=def]').count(), 0); await p.click('[data-a=toutNiveau]'); await p.click('[data-a=arreter]'); await p.waitForSelector('.themes'); await p.click('[data-a=accueil]');
    /* Mission impossible au nouveau niveau : l'élève n'est plus compté. */
    await p.click('text=Quitter'); await p.click('[data-a=essaiProf]'); await p.evaluate(() => D.ajouterMission({ titre: 'Être', groupe: 'g1', savoir: 'etre', points: [], nb: 5, echeance: '', eleves: ['e0', 'e1'], msg: '' })); await p.evaluate(() => D.changerNiveau('e0', 4));
    await p.click('nav [data-v=missions]'); await p.waitForSelector('text=0 sur 1');
    /* Question réécrite : l'approbation de l'ancien texte est retirée, les autres restent. */
    const p2 = await nouvelle({}); await p2.evaluate(() => { const c = 'francisation-demo-1', b = JSON.parse(localStorage.getItem(c)); b.v = 2; b.validees = ['n1-14', 'n1-01']; localStorage.setItem(c, JSON.stringify(b)); }); await p2.reload(); await p2.waitForSelector('form');
    assert.deepEqual(await p2.evaluate(async () => (await D.lire()).validees), ['n1-01']);
    /* Remise à zéro : confirmation d'abord. */
    await p.click('nav [data-v=groupes]'); await p.click('[data-a=sup][data-v=raz]'); await p.click('[data-a=raz]'); await p.waitForSelector('.retour'); assert.equal(await nb(), avant);
  })();
  /* À propos : ouverte de l'accueil et pendant une série, retour au même endroit ; chiffres exacts ; liens sûrs. */
  const apropos = [['tel', 390], ['ordi', 1280]].map(async ([nom, w]) => {
    const p = await nouvelle({ viewport: { width: w, height: 800 } }); await p.click('#voir-apropos'); await p.waitForSelector('#apropos[open]'); assert.equal(await p.evaluate(() => document.activeElement.id), 'fermer-apropos');
    assert.match(await p.textContent('.etat'), new RegExp(`0 question approuvée sur ${QUESTIONS.length}`)); assert(await p.$$eval('.apropos a', a => a.length > 5 && a.every(x => x.href.startsWith('https://') && x.rel === 'noopener'))); await large(p, 'apropos-' + nom);
    await p.click('#fermer-apropos'); await p.fill('#c-ini', 'AB1'); await p.click('#voir-apropos'); await p.keyboard.press('Escape'); assert.equal(await p.inputValue('#c-ini'), 'AB1', 'rien de perdu'); assert(!await p.isVisible('#apropos'));
    /* Guide : les deux parties à l'entrée, une phrase par onglet pour l'enseignante, seulement ses étapes pour l'élève ; une page imprimée. */
    const guide = async (n, pas) => { await p.click('#voir-guide'); await p.waitForSelector('#apropos[open] .pas'); assert.equal(await p.locator('.pas li').count(), pas); assert(!/undefined/.test(await p.textContent('#apropos'))); await large(p, `guide-${n}-${nom}`); if (n === 'prof' && nom === 'ordi') { const pdf = await p.pdf({ format: 'Letter', path: cap && `${cap}/guide.pdf` }); assert.equal(pdf.toString('latin1').match(/\/Type \/Page\b/g).length, 1, 'guide : une seule page'); } await p.click('#fermer-apropos'); };
    await guide('entree', 11); await p.click('[data-a=essaiProf]'); await p.waitForSelector('nav'); assert.equal(await p.locator('nav button').count(), 7); await guide('prof', 11); await p.click('text=Quitter'); await p.click('text=Élève, niveau 1'); await p.waitForSelector('.afaire'); await guide('eleve', 4);
  });
  /* Répétition espacée, comme un vrai élève : première série, date donnée, retour le lendemain, puis trois jours plus tard. */
  const espace = (async () => {
    const p = await nouvelle({ viewport: { width: 390, height: 844 }, timezoneId: 'America/Toronto' }), le = async (j, h) => { await p.clock.setFixedTime(new Date(`2027-01-${j}T${h}:00:00-05:00`)); };
    await le('04', '10'); await p.reload(); await p.evaluate(() => D.ajouterEleve('g1', 'ZZ', 1, '4321'));
    const entrer = async () => { await p.fill('#c-ini', 'ZZ1'); await p.fill('#c-nip', '4321'); await p.click('[data-f=eleve] button'); await p.waitForSelector('.afaire'); };
    const jouer = async () => { for (let g = 0; g < 30; g++) {
      await p.waitForSelector('.avance, h1'); if (await p.$('h1')) return; const k = await p.textContent('.avance span');
      if (await p.$('[data-a=verso]')) { await p.click('[data-a=verso]'); await p.click('[data-v=facile]'); }
      else {
        if (await p.$('.paires')) for (const i of await p.$$eval('[data-a=gauche]', b => b.map(x => x.dataset.v))) { await p.click('#g' + i); await p.click('#d' + i); await p.waitForSelector(`#g${i}.bon`); }
        else { const t = s => s.replace(/\s/g, ' '), o = (await p.$$eval('.choix button', b => b.map(x => x.textContent))).map(t), c = t(await p.textContent('.consigne')), x = QUESTIONS.find(q => q.n === 1 && q.v === 'cest' && q.c === c && q.m && o.includes(q.b) && q.m.every(m => o.includes(m[0]))); await p.click(`.choix button >> nth=${o.indexOf(x.b)}`); }
        await p.click('#suite');
      }
      await p.waitForFunction(k => document.querySelector('.avance span')?.textContent !== k, k);
    } };
    await entrer(); assert.equal(await p.locator('.dates-bas, [data-a=reviser], .progres').count(), 0, 'rien à réviser avant de commencer'); assert.deepEqual((await p.$$eval('.cat h2', h => h.map(x => x.textContent))), ['Nouveau', 'Au choix']); assert.match(await p.textContent('.cat'), /Nouveau thème\s*: L’alphabet et les chiffres/);
    await p.click('[data-a=niveau]'); await p.click('[data-a=bloc][data-v=cest]'); await p.click('.grand button'); await jouer(); await p.waitForSelector('.neuf.vu'); assert.match(await p.textContent('.progres'), /C’est\s*6 questions réussies sur 6\s*\+ 6 nouvelles questions réussies/); assert.match(await p.textContent('[data-a=ouvrirMission]'), /Mission\s*: /, 'la mission passe avant un nouveau thème'); assert.match(await p.textContent('.rdv'), /prochaine révision.*Demain, mardi 5 janvier/i); await large(p, 'rdv-bilan');
    /* Fait aujourd'hui : gris dans la liste et à l'accueil ; pratiquer de nouveau reste possible, la date ne bouge pas. */
    await p.click('[data-a=accueil]'); assert.match(await p.textContent('.progres'), /niveau 1\s*6 questions réussies sur \d{2,}/); assert.match(await p.textContent('.afaire li.fait'), /C’est fait pour aujourd’hui/); assert.equal(await p.textContent('.afaire .un .no'), '1'); await p.click('[data-a=niveau]'); assert.deepEqual(await p.$$eval('.themes .fait', b => b.map(x => x.dataset.v)), ['cest']); await large(p, 'fait-themes'); await p.click('.themes .fait'); await p.waitForSelector('.carte.fait >> [data-a=ouvrirMission]'); await large(p, 'fait-theme'); await p.click('.carte.fait [data-a=jouer]'); await jouer(); await p.click('[data-a=accueil]'); await p.click('[data-a=reprendre]'); await jouer(); assert.equal(await p.locator('.plus').count(), 0, 'rien de nouveau à compter'); assert.equal(await p.locator('[data-a=reprendre]').count(), 1);
    await p.click('[data-a=accueil]'); assert.match(await p.textContent('.dates-bas'), /Prochaine révision\s*: demain, mardi 5 janvier/); await large(p, 'rdv-accueil-attente'); await p.click('[data-a=agenda]'); assert.match(await p.textContent('.dates'), /Dernière fois\s*: lundi 4 janvier.*Prochaine fois\s*: mardi 5 janvier/); await large(p, 'rdv-dates');
    await p.click('.dates [data-a=bloc]'); assert.match(await p.textContent('.prochain'), /mardi 5 janvier/); await large(p, 'rdv-theme');
    await le('05', '07'); await p.reload(); await entrer(); assert.match(await p.textContent('.afaire li'), /1\s*Questions à revoir\s*7 questions/); assert.deepEqual((await p.$$eval('.cat h2', h => h.map(x => x.textContent))), ['À réviser', 'Nouveau', 'Au choix']); assert.deepEqual(await p.$$eval('.no', x => x.map(y => +y.textContent)), [1, 2, 3, 4]); await p.click('[data-a=niveau]'); assert.equal(await p.locator('.neuf').count(), Object.keys(SAVOIRS).filter(v => SAVOIRS[v].n[1]).length - 1); await p.click('[data-a=accueil]'); await large(p, 'rdv-accueil');
    await p.click('[data-a=reviser]'); await p.click('[data-a=arreter]'); await p.waitForSelector('.afaire'); await p.click('[data-a=reviser]'); await jouer(); assert.match(await p.textContent('.rdv'), /Vendredi 8 janvier/); assert.equal(await p.locator('[data-a=retour]').count(), 0);
    /* Mission limitée à une partie : le même total sur la page de la mission et à la fin de la série. */
    await p.evaluate(async () => { await D.ajouterMission({ titre: 'Une partie', groupe: 'g1', savoir: 'cest', points: ['cestsens'], nb: 5, echeance: '2027-01-05', eleves: [], msg: '' }); }); await p.click('[data-a=accueil]'); await p.click('[data-a=niveau]'); await p.click('[data-a=accueil]'); await p.click('.afaire li:has-text("Une partie") button'); await p.waitForSelector('.retenir'); const total = async () => /sur (\d+)/.exec(await p.textContent('.progres'))[1], tm = await total(); await p.click('[data-a=jouer] >> nth=0'); await jouer(); assert.equal(await total(), tm, 'mission : même total'); assert.match(await p.textContent('.progres'), /mission/); await large(p, 'progres-mission');
    /* Mission : le tout en haut, ses parties en dessous ; une partie seule ne termine pas la mission. */
    await p.click('[data-a=accueil]'); await p.click('[data-a=ouvrirMission]'); await p.waitForSelector('.grand >> text=Faire toute la mission'); await p.waitForSelector('text=Voici les parties de la mission.'); await large(p, 'mission');
    await p.click('.parties button >> nth=0'); await p.click('[data-a=arreter]'); await p.waitForSelector('text=Faire toute la mission');
    await p.evaluate(async () => { const b = await D.lire(); await D.finSerie({ e: b.eleves.find(e => e.ini === 'ZZ1').id, nb: 1, ok1: 1, v: 'imp', m: 'm1' }); }); await p.click('[data-a=accueil]'); await p.waitForSelector('.afaire'); assert.equal(await p.locator('[data-a=ouvrirMission]').count(), 0, 'mission terminée');
    /* Missions : la plus urgente d'abord ; date passée signalée ; exercice retiré pendant la visite : explication. */
    await p.evaluate(async () => { for (const [titre, echeance] of [['Loin', '2027-03-01'], ['Passée', '2026-12-01'], ['Près', '2027-01-20']]) await D.ajouterMission({ titre, groupe: 'g1', savoir: 'nb', points: ['nbemp'], nb: 5, echeance, eleves: [], msg: '' }); });
    await p.click('[data-a=niveau]'); await p.click('[data-a=accueil]'); await p.waitForSelector('.afaire'); const ti = (await p.$$eval('.quoi', x => x.map(y => y.textContent))).filter(x => /Mission/.test(x)); assert.deepEqual(ti.map(x => /Passée|Près|Loin/.exec(x)[0]), ['Passée', 'Près', 'Loin']); assert.match(ti[0], /À faire maintenant\. Date prévue\s*: mardi 1er décembre/);
    await p.evaluate(async () => { const b = await D.lire(); await D.supprimerMission(b.missions.find(m => m.titre === 'Passée').id); }); await p.click('[data-a=ouvrirMission] >> nth=0'); await p.waitForSelector('text=Cet exercice n’est plus disponible.');
    /* L'enseignante voit la même date, puis le retard. */
    await le('12', '10'); await p.reload(); await p.click('[data-a=essaiProf]'); await p.click('nav [data-v=eleves]'); const l = p.locator('#t-eleves tr', { hasText: 'ZZ1' }); assert.match(await l.textContent(), /À réviser depuis le 8 janv/); await p.selectOption('#f-savoir', 'nb'); assert.doesNotMatch(await p.locator('#t-eleves tr', { hasText: 'ZZ1' }).textContent(), /depuis/, 'date du savoir choisi'); await p.selectOption('#f-savoir', ''); await l.locator('[data-a=fiche]').click(); await p.waitForSelector('text=Dates de révision'); await large(p, 'rdv-fiche');
  })();
  await Promise.all([...eleves, ...profs, corriges, ecoute, papier, jourFait, parEleve, toutProgramme, espace, ...apropos]);
  assert.deepEqual(faits.sort(), Object.keys(SAVOIRS).flatMap(v => Object.keys(SAVOIRS[v].n).map(n => v + n)).sort(), 'tous les thèmes essayés');
  await nav.close(); assert.deepEqual(errs, []); console.log(`Tout passe : ${QUESTIONS.length} questions, ${Object.keys(SAVOIRS).length} savoirs, 4 niveaux, élève et enseignant.`);
})().catch(e => { console.error(e); process.exit(1); });
