import { useEffect, useRef } from 'react';
import useInfiniteFeed from '../hooks/useInfiniteFeed';
import ArticleCard from './ArticleCard';

export default function Feed({ category, onOpen, bookmarkIds }) {
  const { articles, loading, error, hasMore, loadMore } = useInfiniteFeed(category);
  const sentinel = useRef(null);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && loadMore(), { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, [loadMore, articles.length]);

  return (
    <>
      <div className="grid">
        {articles.map((a) => (
          <ArticleCard key={a.id} article={a} onOpen={onOpen} bookmarked={bookmarkIds.has(a.id)} />
        ))}
      </div>
      {loading && <p className="status">Loading…</p>}
      {error && (
        <p className="status error">
          {error} <button onClick={loadMore}>Retry</button>
        </p>
      )}
      {!hasMore && !loading && <p className="status">You're all caught up.</p>}
      <div ref={sentinel} style={{ height: 1 }} />
    </>
  );
}
