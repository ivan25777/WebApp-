import { useMemo, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addProduct, removeProduct, updateProduct } from '../store/productsSlice.js'

export default function Task1(){
  const products=useSelector(s=>s.products)
  const dispatch=useDispatch()
  const [form,setForm]=useState({name:'',price:'',qty:'1'})
  const [errors,setErrors]=useState({})
  const [editingId,setEditingId]=useState(null)

  const total=useMemo(()=>products.reduce((s,p)=>s+p.price*p.qty,0),[products])

  function validate(){
    const e={}
    if(!form.name.trim()) e.name='Введите название'
    if(form.price===''||isNaN(form.price)||Number(form.price)<=0) e.price='Цена должна быть > 0'
    if(form.qty===''||isNaN(form.qty)||Number(form.qty)<=0||!Number.isInteger(Number(form.qty))) e.qty='Количество — целое число > 0'
    setErrors(e); return Object.keys(e).length===0
  }
  function submit(ev){
    ev.preventDefault(); if(!validate()) return
    const data={name:form.name.trim(),price:Number(form.price),qty:Number(form.qty)}
    if(editingId) dispatch(updateProduct({id:editingId,...data}))
    else dispatch(addProduct({id:Date.now(),...data}))
    setForm({name:'',price:'',qty:'1'}); setErrors({}); setEditingId(null)
  }
  function edit(p){ setEditingId(p.id); setForm({name:p.name,price:String(p.price),qty:String(p.qty)}); setErrors({}) }
  function remove(id){ dispatch(removeProduct(id)); if(editingId===id){setEditingId(null);setForm({name:'',price:'',qty:'1'})} }

  return <div className="card">
    <h1>Задание 1. Калькулятор продуктов</h1>
    <form className="form" onSubmit={submit} noValidate>
      <input className={errors.name?'invalid':''} placeholder="Название" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
      {errors.name&&<span className="error">{errors.name}</span>}
      <div className="row">
        <input className={errors.price?'invalid':''} type="number" step="0.01" placeholder="Цена одной единицы" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/>
        <input className={errors.qty?'invalid':''} type="number" placeholder="Количество" value={form.qty} onChange={e=>setForm({...form,qty:e.target.value})}/>
        <button type="submit">{editingId?'Сохранить':'Добавить'}</button>
        {editingId&&<button type="button" className="secondary" onClick={()=>{setEditingId(null);setForm({name:'',price:'',qty:'1'})}}>Отмена</button>}
      </div>
      {errors.price&&<span className="error">{errors.price}</span>}
      {errors.qty&&<span className="error">{errors.qty}</span>}
    </form>
    <p className="muted">Редактирование: кнопка «Изменить» или двойной клик по строке.</p>
    <table>
      <thead><tr><th>Название</th><th>Цена</th><th>Кол-во</th><th>Сумма</th><th>Действия</th></tr></thead>
      <tbody>
        {products.map(p=><tr key={p.id} data-editable onDoubleClick={()=>edit(p)}>
          <td>{p.name}</td><td>{p.price} ₽</td><td>{p.qty}</td><td>{p.price*p.qty} ₽</td>
          <td><div className="row"><button className="secondary" onClick={()=>edit(p)}>Изменить</button>
          <button className="danger" onClick={()=>remove(p.id)}>Удалить</button></div></td>
        </tr>)}
        {products.length===0&&<tr><td colSpan="5">Продуктов пока нет</td></tr>}
      </tbody>
    </table>
    <p className="total">Итого: {total} ₽</p>
  </div>
}
