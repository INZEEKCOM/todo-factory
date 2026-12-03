const test = require('node:test');
const assert = require('node:assert');
const server = require('../server');

test('deleting to-dos', async (t) => {
  await new Promise((resolve) => server.listen(0, resolve));
  t.after(() => server.close());
  const base = `http://localhost:${server.address().port}`;

  await t.test('can delete a to-do and it is gone from the list', async () => {
    const todo = await (await fetch(`${base}/api/todos`, {
      method: 'POST',
      body: JSON.stringify({ text: 'Walk the dog' }),
    })).json();

    const deleted = await fetch(`${base}/api/todos/${todo.id}`, { method: 'DELETE' });
    assert.strictEqual(deleted.status, 200);
    assert.deepStrictEqual(await deleted.json(), todo);

    const list = await (await fetch(`${base}/api/todos`)).json();
    assert.ok(!list.some((t) => t.id === todo.id));
  });

  await t.test('deleting an unknown id returns 404', async () => {
    const res = await fetch(`${base}/api/todos/99999`, { method: 'DELETE' });
    assert.strictEqual(res.status, 404);
    assert.deepStrictEqual(await res.json(), { error: 'todo not found' });
  });

  await t.test('the page has a Delete button for each to-do', async () => {
    const html = await (await fetch(`${base}/`)).text();
    assert.match(html, /<button class="delete"[^>]*>Delete<\/button>/);
  });
});
