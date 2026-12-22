const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const contract = require('../src/docs/openapi');

// Credencial apenas do processo de teste, sem depender do .env local.
process.env.JWT_SECRET = 'segredo-exclusivo-do-teste-local';
const app = require('../app');

test('Swagger cobre todas as rotas de negócio e suas exigências de autenticação', () => {
  const normalize = (url) => url.replace(/:[^/]+|\{[^}]+\}/g, '{}').replace(/\/$/, '');
  const documented = new Map();
  for (const [url, operations] of Object.entries(contract.paths)) {
    for (const [method, operation] of Object.entries(operations)) {
      const key = `${method.toUpperCase()} ${normalize(url)}`;
      assert.ok(!documented.has(key), `Template duplicado: ${key}`);
      documented.set(key, operation);
      for (const [, name] of url.matchAll(/\{([^}]+)\}/g)) {
        assert.ok(operation.parameters?.some((parameter) =>
          parameter.in === 'path' && parameter.name === name && parameter.required
        ), `Parâmetro obrigatório ausente: ${method} ${url} (${name})`);
      }
    }
  }

  const registered = new Set(['GET /api/health']);
  for (const file of ['user.js', 'articles.js']) {
    const source = readFileSync(path.join(__dirname, '../src/router', file), 'utf8');
    for (const [, method, url, handlers] of source.matchAll(/^router\.(get|post|put|patch|delete)\(['"]([^'"]+)['"],(.*)$/gm)) {
      const key = `${method.toUpperCase()} ${normalize(url)}`;
      registered.add(key);
      const operation = documented.get(key);
      assert.ok(operation, `Rota sem documentação: ${key}`);
      assert.equal(Boolean(operation.security?.length), /^\s*auth\s*,/.test(handlers),
        `Autenticação diferente da rota: ${key}`);
    }
  }
  assert.deepEqual([...documented.keys()].sort(), [...registered].sort());
});

test('documentação e rotas básicas funcionam sem consultar o banco', async (t) => {
  const server = app.listen(0, '127.0.0.1');
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
    server.closeAllConnections();
  }));
  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });
  const base = `http://127.0.0.1:${server.address().port}`;

  const health = await fetch(`${base}/api/health`);
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), {
    status: 'ok', message: 'API do blog funcionando',
  });

  const docs = await fetch(`${base}/api-docs/`);
  assert.equal(docs.status, 200);
  assert.match(docs.headers.get('content-type'), /text\/html/);
  assert.match(await docs.text(), /swagger-ui/);

  const asset = await fetch(`${base}/api-docs/swagger-ui-bundle.js`);
  assert.equal(asset.status, 200);
  await asset.arrayBuffer();

  const spec = await fetch(`${base}/api-docs.json`);
  assert.equal(spec.status, 200);
  const contract = await spec.json();
  assert.equal(contract.openapi, '3.0.3');
  assert.ok(contract.components.schemas.Cadastro.required.includes('pass'));
  assert.deepEqual(contract.paths['/api/me'].get.security, [{ bearerAuth: [] }]);

  const session = await fetch(`${base}/api/me`);
  assert.equal(session.status, 401);
  assert.equal((await session.json()).message, 'Autenticação necessária');

  const login = await fetch(`${base}/api/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}',
  });
  assert.equal(login.status, 400);
  assert.equal((await login.json()).message, 'Informe um e-mail válido');
});
