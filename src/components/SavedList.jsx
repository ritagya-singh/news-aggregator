import { useEffect, useState } from 'react';
import { api } from '../api';
import ArticleCard from './ArticleCard';

export default function SavedList({ kind, onOpen, bookmarkIds }) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setItems(null);
    setError('');
    (kind === 'bookmarks' ? api.getBookmarks() : api.getHistory()).then(setItems).catch((e) => setError(e.message));
  }, [kind]);

  if (error) return <p className="status error">{error}</p>;
  if (!items) return <p className="status">Loading…</p>;

  const shown = kind === 'bookmarks' ? items.filter((a) => bookmarkIds.has(a.id)) : items;

  return (
    <>
      {kind === 'history' && shown.length > 0 && (
        <button className="clear" onClick={async () => { await api.clearHistory(); setItems([]); }}>
          Clear history
        </button>
      )}
      {shown.length === 0 && <p className="status">Nothing here yet.</p>}
      <div className="grid">
        {shown.map((a) => (
          <ArticleCard key={a.id} article={a} onOpen={onOpen} bookmarked={bookmarkIds.has(a.id)} />
        ))}
      </div>
    </>
  );
}
