const base = `${import.meta.env.VITE_API ?? 'http://localhost:5000'}/api/todo`;

async function call(path, method = 'GET', body) {
  const answer = await fetch(base + path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body && JSON.stringify(body),
  });
  if (!answer.ok) throw new Error(`The API answered ${answer.status}`);
  return answer.status === 204 ? null : answer.json();
}

export const list = () => call('');
export const add = (title) => call('', 'POST', { title });
export const change = (todo) => call(`/${todo.id}`, 'PUT', todo);
export const remove = (id) => call(`/${id}`, 'DELETE');
