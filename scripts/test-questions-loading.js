// Engine/transport test with a minimal DOM, not a real browser file:// test.
// node scripts/test-questions-loading.js SCRATCH/work/docs/questions
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const directory = path.resolve(process.argv[2]);
const source = fs.readFileSync(path.join(directory, 'quiz.js'), 'utf8');
const tick = () => new Promise(resolve => setImmediate(resolve));

async function run(protocol) {
  const events = {}, nodes = {}, scripts = [];
  let answers = {}, requests = 0;
  const element = tag => ({tag, children: [], value: '', hidden: false, disabled: false,
    append(child) { this.children.push(child); }, remove() {}, scrollIntoView() {},
    addEventListener(name, callback) { events[`${this.id}:${name}`] = callback; },
    set innerHTML(value) { this.html = value; this.children = []; if (this.id === '#quiz') answers = {}; },
    get innerHTML() { return this.html || ''; }});
  for (const id of ['#quiz','#result','#generate','#finish','#unit','#unit-heading','#bank-status']) {
    nodes[id] = element('div'); nodes[id].id = id;
  }
  nodes['#unit'].value = '2';
  const document = {head: {append(script) { scripts.push(script); }}, createElement: element,
    querySelector(selector) {
      if (nodes[selector]) return nodes[selector];
      const match = selector.match(/^input\[name="(.+)"\]:checked$/);
      return match && answers[match[1]] ? {value: answers[match[1]]} : null;
    }};
  const context = {document, window: {}, URLSearchParams, location: {protocol, search: '?unit=2'},
    fetch() { requests++; throw Error('fetch must not be used'); }};
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(directory,'units.js'),'utf8'), context);
  vm.runInContext(source + '\nthis.state = () => ({bank,selected}); this.readBank = readBank; this.testEscape = escapeHTML;', context);
  function load(index) {
    const script = scripts[index];
    vm.runInContext(fs.readFileSync(path.join(directory,script.src),'utf8'), context);
    script.onload();
  }
  const unitIds = nodes['#unit'].children.map(option => String(option.value));
  assert.ok(unitIds.includes('1') && unitIds.includes('2'));
  assert.equal(nodes['#generate'].disabled, true);
  load(0); await tick();
  assert.equal(context.state().bank.length, 40);
  assert.ok(context.state().bank.every(q => q.id.startsWith('VA-')));
  assert.equal(nodes['#bank-status'].textContent, '40 preguntas disponibles');
  events['#generate:click']();
  assert.equal(nodes['#quiz'].children.length, 8);
  for (const q of context.state().selected) answers[q.id] = q.correct;
  events['#finish:click']();
  assert.match(nodes['#result'].innerHTML, /Puntuación: 8\/8/);
  assert.match(nodes['#result'].innerHTML, /<p>.+<\/p>/);

  nodes['#unit'].value = '1'; events['#unit:change']();
  assert.equal(nodes['#generate'].disabled, true);
  assert.equal(nodes['#result'].innerHTML, '');
  assert.equal(Object.keys(answers).length, 0);
  // Switch back before the U1 request resolves: late U1 must not overwrite U2.
  nodes['#unit'].value = '2'; events['#unit:change'](); await tick();
  load(1); await tick();
  assert.ok(context.state().bank.every(q => q.id.startsWith('VA-')));
  nodes['#unit'].value = '1'; events['#unit:change'](); await tick();
  assert.equal(context.state().bank.length, 40);
  assert.ok(context.state().bank.every(q => q.id.startsWith('PROB-')));
  events['#generate:click']();
  assert.equal(context.state().selected.length, 8);
  nodes['#unit'].value = '2'; events['#unit:change'](); await tick();
  events['#generate:click']();
  assert.ok(context.state().selected.every(q => q.id.startsWith('VA-')));
  assert.equal(Object.keys(answers).length, 0);
  assert.equal(nodes['#result'].innerHTML, '');
  assert.equal(scripts.length, 2); // Each bank loaded only once.
  assert.equal(requests, 0);
  // The new unit uses the same loader and supports a different bank size.
  assert.ok(unitIds.includes('3'));
  nodes['#unit'].value = '3'; events['#unit:change'](); load(2); await tick();
  assert.equal(context.state().bank.length, 66);
  assert.ok(context.state().bank.every(q => q.id.startsWith('DN-')));
  assert.equal(Object.keys(answers).length, 0);
  events['#generate:click']();
  for (const q of context.state().selected) answers[q.id] = q.correct;
  events['#finish:click']();
  assert.match(nodes['#result'].innerHTML, /Puntuación: 8\/8/);
  nodes['#unit'].value = '1'; events['#unit:change'](); await tick();
  assert.equal(context.state().bank.length, 40);
  assert.equal(Object.keys(answers).length, 0);
  assert.ok(unitIds.includes('4'));
  nodes['#unit'].value = '4'; events['#unit:change'](); load(3); await tick();
  assert.equal(context.state().bank.length, 20);
  assert.ok(context.state().bank.every(q => q.id.startsWith('VEC-')));
  // Every U4 item: render options, select its key and show its explanation.
  const u4 = context.state().bank.slice();
  for (const q of u4) {
    vm.runInContext(`bank = bank.filter(q => q.id === ${JSON.stringify(q.id)}); renderQuiz();`, context);
    assert.equal(nodes['#quiz'].children.length, 1);
    assert.equal(nodes['#quiz'].children[0].children.length, 4);
    answers[q.id] = q.correct;
    events['#finish:click']();
    assert.match(nodes['#result'].innerHTML, /Puntuación: 1\/1/);
    assert.ok(nodes['#result'].innerHTML.includes(context.testEscape(q.explanation)));
    const incorrect = ['a','b','c','d'].filter(letter => letter !== q.correct);
    for (const letter of incorrect) {
      answers[q.id] = letter;
      events['#finish:click']();
      assert.match(nodes['#result'].innerHTML, /Puntuación: 0\/1/);
    }
    context.restoreU4 = u4;
    vm.runInContext('bank = restoreU4.slice();', context);
  }
  nodes['#unit'].value = '3'; events['#unit:change'](); await tick();
  assert.equal(context.state().bank.length, 66);
  assert.equal(Object.keys(answers).length, 0);
  // All later units: exercise every key, every distractor, explanation and reset.
  for (const id of unitIds.filter(id => Number(id) > 4)) {
    nodes['#unit'].value = id; events['#unit:change']();
    load(scripts.length-1); await tick();
    const items = context.state().bank.slice();
    assert.ok(items.length >= 8);
    assert.equal(Object.keys(answers).length, 0);
    events['#generate:click']();
    assert.equal(context.state().selected.length, 8);
    for (const q of items) {
      context.restoreBank = items;
      vm.runInContext(`bank = restoreBank.filter(q => q.id === ${JSON.stringify(q.id)}); renderQuiz();`, context);
      assert.equal(nodes['#quiz'].children.length, 1);
      assert.equal(nodes['#quiz'].children[0].children.length, 4);
      for (const letter of ['a','b','c','d']) {
        answers[q.id] = letter; events['#finish:click']();
        assert.ok(nodes['#result'].innerHTML.includes(`Puntuación: ${letter===q.correct?1:0}/1`));
        assert.ok(nodes['#result'].innerHTML.includes(context.testEscape(q.explanation)));
      }
    }
    vm.runInContext('bank = restoreBank.slice();', context);
    events['#generate:click']();
    assert.equal(Object.keys(answers).length, 0);
    assert.equal(nodes['#result'].innerHTML, '');
  }
  const failure = context.readBank('unit99.js'); scripts[scripts.length-1].onerror();
  await assert.rejects(failure, /Bank not found/);
  await assert.rejects(context.readBank('../private.js'), /Invalid bank file/);
  assert.equal(fs.existsSync(path.join(directory,'units.json')), false);
  console.log(`PASS: ${protocol} engine fixture, units ${unitIds.join(',')}, score/explanations, reset, cached load, late response, errors, no fetch.`);
}
run('file:').then(() => run('http:')).catch(error => { console.error(error); process.exitCode = 1; });
