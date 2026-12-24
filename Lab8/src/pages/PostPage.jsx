import { Link, useParams } from 'react-router-dom'
export default function PostPage({posts}){
  const {id}=useParams(); const post=posts.find(p=>String(p.id)===id)
  if(!post) return <div className="card"><p>Пост не найден.</p><Link to="/task3">← К списку</Link></div>
  return <div className="card"><h1>{post.title}</h1><p>{post.text}</p>
    <p className="muted">{new Date(post.date).toLocaleString('ru-RU')}</p>
    <Link to="/task3">← К списку</Link></div>
}
