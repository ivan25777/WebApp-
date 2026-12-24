import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
export default function PostPage(){const {id}=useParams();const posts=useSelector(s=>s.posts);const post=posts.find(p=>String(p.id)===id);if(!post)return <div className="card"><p>Пост не найден.</p><Link to="/task3">← К списку</Link></div>;return <div className="card"><h1>{post.title}</h1><p>{post.text}</p><p className="muted">{new Date(post.date).toLocaleString('ru-RU')}</p><Link to="/task3">← К списку</Link></div>}
