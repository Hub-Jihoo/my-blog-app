import { Link } from 'react-router-dom';

// 单个归档月份：标题 + 篇数 + 文章列表
export default function ArchiveItem({ month, posts }) {
  const [year, m] = month.split('-');
  return (
    <div className="archive-month">
      <div className="archive-count">
        {year}年{Number(m)}月 · 共 {posts.length} 篇
      </div>
      <ul className="archive-list">
        {posts.map((p) => (
          <li key={p.id}>
            <span className="archive-date">{p.date.slice(5, 10)}</span>
            <Link to={`/post/${p.id}`}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
