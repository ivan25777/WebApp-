import { useState } from 'react'
import PostForm from '../components/PostForm.jsx'
import PostList from '../components/PostList.jsx'
// Главный AppComponent задания 2: объединяет два независимых компонента
export default function Task2(){
  const [posts,setPosts]=useState([])
  const addPost=({title,text})=>setPosts(ps=>[{id:Date.now(),title,text,date:new Date().toISOString()},...ps])
  const deletePost=id=>setPosts(ps=>ps.filter(p=>p.id!==id))
  return <div className="card">
    <h1>Задание 2. Посты на хуках</h1>
    <PostForm onAdd={addPost}/>
    <hr/>
    <PostList posts={posts} onDelete={deletePost}/>
  </div>
}
