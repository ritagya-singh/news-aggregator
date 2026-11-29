import { useCallback, useEffect, useState } from 'react';
import { api } from './api';
import CategoryTabs from './components/CategoryTabs';
import Feed from './components/Feed';
import SavedList from './components/SavedList';
import ArticleModal from './components/ArticleModal';

const CATEGORIES = [['tech', 'Tech'], ['finance', 'Finance'], ['global', 'Global'], ['sports', 'Sports']];
const VIEWS = [['feed', 'Feed'], ['bookmarks', 'Bookmarks'], ['history', 'History']];

export default function App() {
  const [view, setView] = useState('feed');
  const [category, setCategory] = useState('tech');
  const [selected, setSelected] = useState(null);
  const [bookmarkIds, setBookmarkIds] = useState(new Set());

  useEffect(() => {
    api.getBookmarks().then((l) => setBookmarkIds(new Set(l.map((a) => a.id)))).catch(console.error);
  }, []);

  const toggleBookmark = useCallback(async (a) => {
    const { bookmarked } = await api.toggleBookmark(a);
    setBookmarkIds((prev) => {
      const n = new Set(prev);
      bookmarked ? n.add(a.id) : n.delete(a.id);
      return n;
    });
  }, []);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <>
      <header className="header">
        <h1>Newsly</h1>
        <div className="views">
          {VIEWS.map(([id, label]) => (
            <button key={id} className={id === view ? 'active' : ''} onClick={() => setView(id)}>{label}</button>
          ))}
        </div>
      </header>

      {view === 'feed' && <CategoryTabs tabs={CATEGORIES} active={category} onChange={setCategory} />}

      <main className="container">
        {view === 'feed' ? (
          <Feed category={category} onOpen={setSelected} bookmarkIds={bookmarkIds} />
        ) : (
          <SavedList kind={view} onOpen={setSelected} bookmarkIds={bookmarkIds} />
        )}
      </main>

      {selected && (
        <ArticleModal
          key={selected.id}
          article={selected}
          bookmarked={bookmarkIds.has(selected.id)}
          onToggleBookmark={toggleBookmark}
          onClose={closeModal}
        />
      )}
    </>
  );
}
