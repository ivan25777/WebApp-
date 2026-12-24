import { useNavigate } from 'react-router-dom'
import PostForm from '../components/PostForm.jsx'
export default function AddPostPage({onAdd}){
  const navigate=useNavigate()
  return <div className="card"><h1>Добавить пост</h1>
    <PostForm onAdd={(p)=>{onAdd(p);navigate('/task3')}}/>
  </div>
}
