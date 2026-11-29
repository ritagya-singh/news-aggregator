import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../api';

export default function useInfiniteFeed(category) {
  const [articles, setArticles] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const pageRef = useRef(1);
  const hasMoreRef = useRef(true);
  const loadingRef = useRef(false);
  const gen = useRef(0); // guards against stale responses after a category switch

  const loadMore = useCallback(async () => {
    if (loadingRef.current || !hasMoreRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    setError('');
    const myGen = gen.current;
    try {
      const data = await api.getNews(category, pageRef.current);
      if (myGen !== gen.current) return;
      setArticles((prev) => {
        const seen = new Set(prev.map((a) => a.id));
        return [...prev, ...data.articles.filter((a) => !seen.has(a.id))];
      });
      pageRef.current += 1;
      hasMoreRef.current = data.hasMore;
      setHasMore(data.hasMore);
    } catch (e) {
      if (myGen === gen.current) setError(e.message);
    } finally {
      if (myGen === gen.current) {
        loadingRef.current = false;
        setLoading(false);
      }
    }
  }, [category]);

  useEffect(() => {
    gen.current += 1;
    pageRef.current = 1;
    hasMoreRef.current = true;
    loadingRef.current = false;
    setArticles([]);
    setHasMore(true);
    loadMore();
  }, [loadMore]);

  return { articles, loading, error, hasMore, loadMore };
}
