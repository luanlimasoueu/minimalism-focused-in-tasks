import test from 'node:test';
import assert from 'node:assert/strict';
import { validateProject, validateContact, acceptsImage, escapeHTML } from '../state.js';

test('campos ausentes são apontados sem modificar os dados existentes', () => {
  const data = { environment: '', description: '', name: 'Pessoa de teste', phone: '' };
  assert.deepEqual(Object.keys(validateProject(data)), ['environment', 'description']);
  assert.deepEqual(validateContact(data), { phone: 'Informe um telefone para contato.' });
  assert.equal(data.name, 'Pessoa de teste');
});
test('pedido inicial não exige foto ou medidas', () => {
  const data = { environment: 'Cozinha', description: 'Armário com forno', name: 'Teste', phone: 'Contato fictício' };
  assert.deepEqual(validateProject(data), {});
  assert.deepEqual(validateContact(data), {});
});
test('referências aceitam somente os tipos previstos e conteúdo é escapado', () => {
  assert.equal(acceptsImage({ type: 'image/png' }), true);
  assert.equal(acceptsImage({ type: 'image/jpeg' }), true);
  assert.equal(acceptsImage({ type: 'text/html' }), false);
  assert.equal(escapeHTML('<img src=x onerror="alert(1)">'), '&lt;img src=x onerror=&quot;alert(1)&quot;&gt;');
});
