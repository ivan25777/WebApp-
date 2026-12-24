import {createSlice} from '@reduxjs/toolkit'
const s=createSlice({name:'products',initialState:[],reducers:{
 addProduct:(st,a)=>{st.push(a.payload)},
 removeProduct:(st,a)=>st.filter(p=>p.id!==a.payload),
 updateProduct:(st,a)=>{const i=st.findIndex(p=>p.id===a.payload.id); if(i!==-1) st[i]=a.payload}
}})
export const {addProduct,removeProduct,updateProduct}=s.actions
export default s.reducer
