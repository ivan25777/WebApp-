import { NavLink, Routes, Route } from 'react-router-dom'
import PostListPage from './PostListPage.jsx'
import AddPostPage from './AddPostPage.jsx'
import PostPage from './PostPage.jsx'
export default function Task3(){
 return <>
  <nav style={{background:'#e2e8f0',borderRadius:8,marginBottom:16}}><NavLink style={{color:'#111827'}} to="/task3">Список постов</NavLink><NavLink style={{color:'#111827'}} to="add">Добавить пост</NavLink></nav>
  <Routes><Route index element={<PostListPage/>}/><Route path="add" element={<AddPostPage/>}/><Route path="post/:id" element={<PostPage/>}/></Routes>
 </>
}
