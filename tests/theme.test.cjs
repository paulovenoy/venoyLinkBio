const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function profile(storage = new Map(), blocked = false) {
  const modes = new Set();
  const image = {};
  const button = { attributes: {}, setAttribute(name, value) { this.attributes[name] = value; }, addEventListener(event, callback) { this[event] = callback; } };
  const document = {
    documentElement: { classList: {
      toggle(key, force) { if (force) modes.add(key); else modes.delete(key); },
      contains(key) { return modes.has(key); },
    } },
    querySelector(selector) {
      if (selector === '#switch button') return button;
      assert.equal(selector, '#profile img');
      return { setAttribute(name, value) { image[name] = value; } };
    },
  };
  const context = vm.createContext({ document, localStorage: { getItem(key) { if (blocked) throw Error("blocked"); return storage.get(key); }, setItem(key, value) { if (blocked) throw Error("blocked"); storage.set(key, value); } } });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../script.js'), 'utf8'), context);
  return { toggle: button.click, image, modes, button };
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

test('restaura a escolha após recarregar e sincroniza o estado acessível', () => {
  const storage = new Map();
  profile(storage).toggle();
  const reloaded = profile(storage);
  assert.ok(reloaded.modes.has('light'));
  assert.equal(reloaded.button.attributes['aria-pressed'], 'true');
  reloaded.toggle();
  const dark = profile(storage);
  assert.equal(dark.modes.has('light'), false);
  assert.equal(dark.button.attributes['aria-pressed'], 'false');
});

test('continua alternando quando ler e gravar a preferência falham', () => {
  const page = profile(new Map(), true);
  assert.equal(page.modes.has('light'), false);
  page.toggle();
  assert.ok(page.modes.has('light'));
  page.toggle();
  assert.equal(page.modes.has('light'), false);
});

test('ignora uma preferência desconhecida', () => {
  const page = profile(new Map([['venoy-theme', 'invalid']]));
  assert.equal(page.modes.has('light'), false);
});
