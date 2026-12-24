import { useState } from 'react'
import { NavLink, Routes, Route } from 'react-router-dom'
import PostListPage from './PostListPage.jsx'
import AddPostPage from './AddPostPage.jsx'
import PostPage from './PostPage.jsx'
// Задание 3: Задание 2, разбитое на страницы
export default function Task3(){
  const [posts,setPosts]=useState([])
  const addPost=({title,text})=>setPosts(ps=>[{id:Date.now(),title,text,date:new Date().toISOString()},...ps])
  const deletePost=id=>setPosts(ps=>ps.filter(p=>p.id!==id))
  return <>
    <nav style={{background:'#e2e8f0',borderRadius:8,marginBottom:16}}>
      <NavLink style={{color:'#111827'}} to="/task3">Список постов</NavLink>
      <NavLink style={{color:'#111827'}} to="add">Добавить пост</NavLink>
    </nav>
    <Routes>
      <Route index element={<PostListPage posts={posts} onDelete={deletePost}/>}/>
      <Route path="add" element={<AddPostPage onAdd={addPost}/>}/>
      <Route path="post/:id" element={<PostPage posts={posts}/>}/>
    </Routes>
  </>
}
