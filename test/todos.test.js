const test = require('node:test');
const assert = require('node:assert');
const server = require('../server');

test('can add a to-do and list it', async (t) => {
  await new Promise((resolve) => server.listen(0, resolve));
  t.after(() => server.close());
  const base = `http://localhost:${server.address().port}`;

  const created = await fetch(`${base}/api/todos`, {
    method: 'POST',
    body: JSON.stringify({ text: 'Buy milk' }),
  });
  assert.strictEqual(created.status, 201);

  const list = await (await fetch(`${base}/api/todos`)).json();
  assert.strictEqual(list[0].text, 'Buy milk');
});