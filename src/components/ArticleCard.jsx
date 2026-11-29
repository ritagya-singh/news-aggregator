import { useState } from 'react';
import { api } from '../api';
import { timeAgo } from '../utils/time';

export default function ArticleCard({ article, onOpen, bookmarked }) {
  const [summary, setSummary] = useState(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  async function onSummarize(e) {
    e.stopPropagation();
    if (summary) return setOpen((o) => !o);
    setLoading(true);
    setErr('');
    try {
      const r = await api.summarize(article.id);
      setSummary(r.bullets);
      setOpen(true);
    } catch (x) {
      setErr(x.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <article className={`card ${open ? 'expanded' : ''}`} onClick={() => onOpen(article)}>
      {article.thumbnail && (
        <img src={article.thumbnail} alt="" loading="lazy" onError={(e) => (e.currentTarget.style.display = 'none')} />
      )}
      <div className="card-body">
        <div className="meta">
          <span className="tag">{article.source}</span>
          <span>{timeAgo(article.publishedAt)}</span>
          <span>{article.readingTime} min read</span>
          {bookmarked && <span title="Bookmarked">★</span>}
        </div>
        <h3>{article.title}</h3>
        {open ? (
          <ul className="summary">{summary.map((b, i) => <li key={i}>{b}</li>)}</ul>
        ) : (
          <p className="desc">{article.description}</p>
        )}
        {err && <p className="error">{err}</p>}
        <div className="card-actions">
          <span className={`chip ${article.sentiment}`}>{article.sentiment}</span>
          <button onClick={onSummarize} disabled={loading}>
            {loading ? 'Summarizing…' : open ? 'Hide summary' : '✨ Summarize'}
          </button>
        </div>
      </div>
    </article>
  );
}
