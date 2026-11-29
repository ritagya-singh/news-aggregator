import { useEffect, useState } from 'react';
import { api } from '../api';
import { timeAgo } from '../utils/time';

export default function ArticleModal({ article, bookmarked, onToggleBookmark, onClose }) {
  const [inHistory, setInHistory] = useState(false);
  const [chat, setChat] = useState([]);
  const [q, setQ] = useState('');
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    const h = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  const addHistory = async () => {
    await api.addHistory(article);
    setInHistory(true);
  };

  async function ask(e) {
    e.preventDefault();
    const question = q.trim();
    if (!question || asking) return;
    setChat((c) => [...c, { role: 'user', text: question }]);
    setQ('');
    setAsking(true);
    try {
      const r = await api.ask(article.id, question);
      setChat((c) => [...c, { role: 'bot', text: r.answer }]);
    } catch (x) {
      setChat((c) => [...c, { role: 'bot', text: x.message }]);
    } finally {
      setAsking(false);
    }
  }

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Close">×</button>
        {article.thumbnail && <img className="hero" src={article.thumbnail} alt="" />}
        <div className="meta">
          <span className="tag">{article.source}</span>
          <span>{timeAgo(article.publishedAt)}</span>
          <span className={`chip ${article.sentiment}`}>{article.sentiment}</span>
        </div>
        <h2>{article.title}</h2>
        <p className="body">{article.content}</p>
        <a href={article.url} target="_blank" rel="noreferrer">Read original ↗</a>

        <div className="modal-actions">
          <button onClick={addHistory} disabled={inHistory}>{inHistory ? '✓ In history' : 'Add to History'}</button>
          <button onClick={() => onToggleBookmark(article)}>{bookmarked ? '★ Bookmarked' : '☆ Bookmark'}</button>
        </div>

        <section className="chat">
          <h4>Ask about this article</h4>
          <div className="chat-log">
            {chat.map((m, i) => <p key={i} className={`msg ${m.role}`}>{m.text}</p>)}
            {asking && <p className="msg bot">Thinking…</p>}
          </div>
          <form onSubmit={ask}>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. What are the risks?" maxLength={300} />
            <button type="submit" disabled={asking}>Ask</button>
          </form>
        </section>
      </div>
    </div>
  );
}
