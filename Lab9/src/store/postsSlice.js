import {createSlice} from '@reduxjs/toolkit'
const s=createSlice({name:'posts',initialState:[],reducers:{
 addPost:(st,a)=>{st.unshift(a.payload)},
 removePost:(st,a)=>st.filter(p=>p.id!==a.payload)
}})
export const {addPost,removePost}=s.actions
export default s.reducer
