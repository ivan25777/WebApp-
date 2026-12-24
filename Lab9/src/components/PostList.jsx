import { useSelector, useDispatch } from 'react-redux'
import { removePost } from '../store/postsSlice.js'
export default function PostList({links=false}){
 const posts=useSelector(s=>s.posts); const dispatch=useDispatch()
 if(!posts.length) return <p className="muted">Постов пока нет.</p>
 return posts.map(p=><article className="post" key={p.id}><h3>{links?<a href={`/task3/post/${p.id}`}>{p.title}</a>:p.title}</h3><p>{p.text}</p><p className="muted">{new Date(p.date).toLocaleString('ru-RU')}</p><button className="danger" onClick={()=>dispatch(removePost(p.id))}>Удалить</button></article>)
}
