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
for (const f of ['questions.js', 'questions-savoirs.js', 'programme.js', 'aide.js']) for (const [, t] of lireJs(f).replace(/\/\*[^]*?\*\//g, '').matchAll(/'((?:[^'\\\n]|\\.)*)'/g)) { assert(!/\p{L} [?!]/u.test(t), 'espace en trop : ' + t); assert(!/[cdjlmnst]\\'\p{L}{3}/iu.test(t), 'apostrophe droite : ' + t); }
for (const v in SAVOIRS) for (const n in SAVOIRS[v].n) for (const s in SAVOIRS[v].n[n].p) assert(QUESTIONS.some(q => q.v === v && q.n === +n && q.s === s && q.t !== 'carte'), `${v} niveau ${n} ${s} : aucune question`);
assert(!SAVOIRS.cod.n[1] && !SAVOIRS.cod.n[2] && !SAVOIRS.dem.n[2], 'pronoms compléments et démonstratifs : à partir du niveau 3');
assert(C.corriger({ r: ['lave-toi'], er: {} }, ' Lave‑toi! ').ok);
assert.equal(C.maitrise([{ ok1: true, d: 1 }]).etat, 'peu');
for (const n of [1, 2, 3, 4]) { const s = C.serie(QUESTIONS, [], { niveau: n }); assert(s.length === 10 && s.every(q => q.n === n)); }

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

  /* Une série complète à chaque niveau ; une erreur volontaire revient à la fin. */
  const eleves = ['AB1', 'ML1', 'ML2', 'YT1'].map(async (ini, k) => {
    const p = await nouvelle({ viewport: { width: 390, height: 844 } }); await p.click(`text=Élève, niveau ${k + 1}`); await p.waitForSelector('.points'); await large(p, `eleve-n${k + 1}`);
    let vus = new Set();
    const blocs = await p.$$eval('[data-a=bloc]', b => b.map(x => x.dataset.v)); assert.deepEqual(blocs, Object.keys(SAVOIRS).filter(v => SAVOIRS[v].n[k + 1]), 'blocs du niveau seulement');
    for (const v of blocs) {
    await p.click(`[data-a=bloc][data-v=${v}]`); await p.waitForSelector('.retenir'); await large(p, `bloc-${v}${k + 1}`);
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
      }
      if (type !== 'carte') await p.click('#suite');
      await p.waitForFunction(q => !document.querySelector('.avance') || document.querySelector('.avance span').textContent.split(' ')[0] !== q, q);
    }
    const [bon, nb] = (await p.textContent('.score')).split(' / ').map(Number); assert.equal(bon, nb - 1, v); assert(nb >= 4 && vues > nb); if (v === 'imp') await large(p, `bilan-n${k + 1}`);
    const t = await p.evaluate(async ([i, v]) => { const b = await D.lire(), e = b.eleves.find(x => x.ini === i); return b.tentatives.filter(t => t.e === e.id && t.v === v && Date.now() - t.d < 6e4); }, [ini, v]);
    assert.equal(t.filter(x => x.ok1 === false && x.ok && x.err).length, 1, 'erreur reprise et classée');
    await p.click('[data-a=retour]'); await p.waitForSelector('.retenir'); await p.click('[data-a=accueil]'); await p.waitForSelector('[data-a=bloc]');
    }
  });

  /* Enseignant : tous les onglets, téléphone et ordinateur. */
  const profs = [['tel', 390], ['ordi', 1280]].map(async ([nom, w]) => {
    const p = await nouvelle({ viewport: { width: w, height: 800 } }); assert.match(await p.textContent('.version'), new RegExp('Version ' + version)); assert.match(await p.textContent('#maj'), /mise à jour\s:\s\d/);
    await p.click('[data-a=modifs]'); assert.equal(await p.locator('#modifs li').count(), Math.min(10, MODIFS.length)); await large(p, 'modifs-' + nom); await p.click('#fermer-modifs'); assert(!await p.isVisible('#modifs')); await large(p, 'entree-' + nom); await p.click('[data-a=essaiProf]'); await p.waitForSelector('.etapes'); await large(p, 'accueil-' + nom);
    /* Bulle d'aide : s'ouvre dans l'écran, se ferme avec Échap ou un clic ailleurs. */
    await p.click('[data-a=aide]'); assert(await p.isVisible('#bulle')); await large(p, 'aide-' + nom); await p.keyboard.press('Escape'); assert(!await p.isVisible('#bulle'));
    await p.click('[data-a=aide]'); await p.click('h1'); assert(!await p.isVisible('#bulle')); await p.click('[data-a=aide]'); await p.click('[data-a=aide]'); assert(!await p.isVisible('#bulle'));
    await p.click('[data-a=apercu][data-v="2"]'); await p.waitForSelector('[data-v=ponct]'); await p.click('text=Espace enseignant'); await p.waitForSelector('.etapes');
    await p.click('.etapes [data-v=points]'); await p.waitForSelector('.chaleur'); assert.equal(await p.locator('.chaleur').count(), 4); assert(!/ [:%»]|« /.test(await p.locator('#app').textContent()), 'espace insécable manquante'); await large(p, 'chaleur-' + nom);
    await p.click('[data-v="3:cod"]'); await p.waitForSelector('#detail'); await large(p, 'detail-' + nom); await p.click('[data-a=details]'); await p.waitForSelector('[data-v="3:codchoix"]'); assert.equal(await p.locator('.chaleur').count(), 1);
    await p.selectOption('#f-savoir', 'imp'); await p.click('[data-v="4:forme"]'); await p.waitForSelector('#detail'); await large(p, 'points-' + nom);
    await p.click('#detail [data-a=cibler]'); await p.waitForSelector('#m-titre'); assert(await p.$$eval('[name=me]:checked', x => x.length) > 0); await large(p, 'missions-' + nom);
    await p.click('text=Envoyer la mission'); await p.waitForFunction(() => document.querySelectorAll('[data-a=supMission]').length === 2);
    /* Point hors niveau refusé. */
    await p.selectOption('#m-savoir', 'cod'); await p.waitForFunction(() => [...document.querySelectorAll('[name=me]')].every(x => x.parentNode.textContent.includes('niveau 3')));
    await p.selectOption('#m-savoir', 'imp'); await p.check('[name=mp][value=pronom]'); await p.click('text=Envoyer la mission'); await p.waitForSelector('#e-mission:not([hidden])');
    await p.click('nav [data-v=programme]'); await p.selectOption('#p-niv', '3'); await p.waitForSelector('#pv-cod'); await large(p, 'programme-' + nom); await p.uncheck('#pv-cod');
    await p.click('text=Quitter'); await p.click('text=Élève, niveau 3'); await p.waitForSelector('[data-a=bloc]'); assert.equal(await p.locator('[data-v=cod]').count(), 0); assert.equal(await p.locator('[data-v=dem]').count(), 1);
    await p.click('text=Quitter'); await p.click('[data-a=essaiProf]'); await p.click('nav [data-v=programme]'); await p.click('[data-a=questions]'); await p.waitForSelector('#b-sav');
    for (const o of ['eleves', 'banque', 'groupes']) { await p.click(`nav [data-v=${o}]`); await p.waitForSelector(`nav [data-v=${o}][aria-current]`); await large(p, `${o}-${nom}`); }
    await p.fill('#a-ini', 'ml'); await p.fill('#a-nip', '5678'); await p.click('[data-f=ajout] button.p'); await p.waitForSelector('.retour'); assert.match(await p.textContent('.retour'), /ML3.*5678/);
    await p.click('nav [data-v=eleves]'); await p.selectOption('#n-e0', '2'); await p.waitForFunction(async () => (await D.lire()).eleves[0].niveau === 2);
    await p.click('[data-a=fiche][data-v=e0]'); await p.waitForSelector('text=Historique, niveau 1'); await large(p, 'fiche-' + nom);
    /* Connexion du nouvel élève, puis blocage après 5 mauvais codes. */
    await p.click('text=Quitter'); const entrer = async n => { await p.fill('#c-ini', 'ML3'); await p.fill('#c-nip', n); await p.click('[data-f=eleve] button'); };
    for (let i = 0; i < 5; i++) { await entrer('0001'); await p.waitForSelector('#e-eleve:not([hidden])'); await p.waitForTimeout(30); }
    await entrer('5678'); await p.waitForFunction(() => /Trop d/.test(document.querySelector('#e-eleve').textContent));
  });
  await Promise.all([...eleves, ...profs]);
  await nav.close(); assert.deepEqual(errs, []); console.log(`Tout passe : ${QUESTIONS.length} questions, ${Object.keys(SAVOIRS).length} savoirs, 4 niveaux, élève et enseignant.`);
})().catch(e => { console.error(e); process.exit(1); });
