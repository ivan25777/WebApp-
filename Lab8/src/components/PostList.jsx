export default function PostList({posts,onDelete,links=false}){
  if(!posts.length) return <p className="muted">Постов пока нет.</p>
  return posts.map(p=><article className="post" key={p.id}>
    <h3>{links?<a href={`/task3/post/${p.id}`}>{p.title}</a>:p.title}</h3>
    <p>{p.text}</p>
    <p className="muted">{new Date(p.date).toLocaleString('ru-RU')}</p>
    <button className="danger" onClick={()=>onDelete(p.id)}>Удалить</button>
  </article>)
}
