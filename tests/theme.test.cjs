const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function profile() {
  const modes = new Set();
  const image = {};
  const document = {
    documentElement: { classList: {
      toggle(key) { if (modes.has(key)) modes.delete(key); else modes.add(key); },
      contains(key) { return modes.has(key); },
    } },
    querySelector(selector) {
      assert.equal(selector, '#profile img');
      return { setAttribute(name, value) { image[name] = value; } };
    },
  };
  const context = vm.createContext({ document });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../script.js'), 'utf8'), context);
  return { toggle: context.toogleMode, image, modes };
}

test('Ativação do tema claro', () => {
  const page = profile();
  page.toggle();
  assert.ok(page.modes.has('light'));
  assert.match(page.image.src, /avatar-light\.png$/);
});

test('Retorno ao avatar escuro', () => {
  const page = profile();
  page.toggle();
  page.toggle();
  assert.equal(page.modes.has('light'), false);
  assert.match(page.image.src, /\/avatar\.png$/);
});

test('Descrição do avatar ao alternar', () => {
  const page = profile();
  page.toggle();
  assert.match(page.image.alt, /claro/i);
  page.toggle();
  assert.match(page.image.alt, /escuro/i);
});

test('Disponibilidade dos avatares dos dois temas', () => {
  const page = profile();
  for (let count = 0; count < 2; count++) {
    page.toggle();
    assert.ok(fs.existsSync(path.join(__dirname, '..', page.image.src)), page.image.src);
  }
});
