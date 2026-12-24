import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addPost } from '../store/postsSlice.js'
export default function PostForm(){
 const dispatch=useDispatch()
 const [title,setTitle]=useState(''),[text,setText]=useState(''),[errors,setErrors]=useState({})
 function submit(e){e.preventDefault();const er={};if(!title.trim())er.title='Введите название';if(!text.trim())er.text='Введите текст';setErrors(er);if(Object.keys(er).length)return;dispatch(addPost({id:Date.now(),title:title.trim(),text:text.trim(),date:new Date().toISOString()}));setTitle('');setText('')}
 return <form className="form" onSubmit={submit} noValidate><input className={errors.title?'invalid':''} placeholder="Название поста" value={title} onChange={e=>setTitle(e.target.value)}/>{errors.title&&<span className="error">{errors.title}</span>}<textarea className={errors.text?'invalid':''} rows="4" placeholder="Текст поста" value={text} onChange={e=>setText(e.target.value)}/>{errors.text&&<span className="error">{errors.text}</span>}<button type="submit">Добавить пост</button></form>
}
