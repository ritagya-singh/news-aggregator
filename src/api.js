const uid = (() => {
  let id = localStorage.getItem('uid');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('uid', id);
  }
  return id;
})();

async function request(path, opts = {}) {
  const res = await fetch('/api' + path, {
    ...opts,
    headers: { 'Content-Type': 'application/json', 'x-user-id': uid },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}
const post = (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) });

export const api = {
  getNews: (category, page) => request(`/news?category=${category}&page=${page}`),
  summarize: (articleId) => post('/ai/summarize', { articleId }),
  ask: (articleId, question) => post('/ai/ask', { articleId, question }),
  getBookmarks: () => request('/user/bookmarks'),
  toggleBookmark: (article) => post('/user/bookmarks/toggle', { article }),
  getHistory: () => request('/user/history'),
  addHistory: (article) => post('/user/history', { article }),
  clearHistory: () => request('/user/history', { method: 'DELETE' }),
};
