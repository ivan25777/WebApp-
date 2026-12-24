import { Link } from 'react-router-dom'
import PostList from '../components/PostList.jsx'
export default function PostListPage({posts,onDelete}){
  return <div className="card"><h1>Список постов</h1>
    <p><Link to="add">+ Добавить пост</Link></p>
    <PostList posts={posts} onDelete={onDelete} links/>
  </div>
}
