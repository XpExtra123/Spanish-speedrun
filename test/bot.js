// Paste into the browser console: await bot(60, .85) plays 60 cards and gets 85% right.
window.bot = async (n = 60, skill = .85) => {
  const wait = ms => new Promise(r => setTimeout(r, ms)), out = { kinds: {}, panels: [], problems: [] };
  const wNew = document.getElementById('w-new');
  if (wNew) { wNew.click(); await wait(30); }
  for (let i = 0; i < n; i++) {
    const me = GAME.card; if (!me) break;
    if (!me.card) {
      const skip = document.getElementById('ds-skip'), mix = document.getElementById('dr-mix');
      if (skip) { skip.click(); await wait(20); continue; }
      if (me.making && !me.done) { // your own sentence: with the AI out of reach you compare with the example and move on
        const box = document.getElementById('mk-in'); box.value = 'Ich trinke heute Kaffee.'; box.form.requestSubmit(); out.kinds.make = (out.kinds.make || 0) + 1;
        for (let k = 0; k < 40 && GAME.card === me && !me.done && !me.root.querySelector('.back .go'); k++) await wait(25);
        const go = me.root.querySelector('.back .go'); if (!go) { out.problems.push('no way on from the writing page'); break; } go.click(); await wait(20); continue;
      }
      if (mix) { mix.click(); await wait(20); continue; }
      out.panels.push((me.root.querySelector('h2')?.textContent || 'panel') + ': ' + (me.root.querySelector('p')?.textContent || ''));
      me.next?.(); await wait(20); continue;
    }
    const c = me.card, good = Math.random() < skill; out.kinds[c.kind] = (out.kinds[c.kind] || 0) + 1;
    if (c.kind === 'pick' || c.kind === 'fix') me.choose(good ? c.opts.indexOf(c.a) : c.opts.findIndex(o => o !== c.a));
    if (c.kind === 'type') { me.root.querySelector('input').value = good ? c.a[0] : 'xx'; me.root.querySelector('form').requestSubmit(); }
    if (c.kind === 'speak') {
      const spType = me.root.querySelector('#sp-type');
      if (spType) { spType.click(); await wait(15); const m2 = GAME.card; m2.root.querySelector('input').value = good ? c.a[0] : 'xx'; m2.root.querySelector('form').requestSubmit(); }
    }
    if (c.kind === 'build') { const want = good ? c.a[0] : null; if (want) { let rest = want; while (rest) { const k = c.toks.findIndex((t, j) => !me.used.includes(j) && (rest === t || rest.startsWith(t + ' '))); me.put(k); rest = rest.slice(c.toks[k].length + 1); } } else c.toks.forEach((_, j) => me.put(j)); }
    const active = GAME.card;
    if (!active.done) out.problems.push('not finished: ' + c.key); else if (good && !active.ok) out.problems.push('right answer refused: ' + c.key);
    if (document.documentElement.scrollWidth > innerWidth) out.problems.push('too wide: ' + c.key);
    await wait(15); if (GAME.card === active) active.next?.();
  }
  return out;
};
