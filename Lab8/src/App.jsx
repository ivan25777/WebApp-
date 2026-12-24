import { NavLink, Routes, Route, Navigate } from 'react-router-dom'
import Task1 from './pages/Task1.jsx'
import Task2 from './pages/Task2.jsx'
import Task3 from './pages/Task3.jsx'
export default function App(){
  return <>
    <nav>
      <NavLink to="/task1">Задание 1</NavLink>
      <NavLink to="/task2">Задание 2</NavLink>
      <NavLink to="/task3">Задание 3</NavLink>
    </nav>
    <main>
      <Routes>
        <Route path="/" element={<Navigate to="/task1" replace/>}/>
        <Route path="/task1" element={<Task1/>}/>
        <Route path="/task2" element={<Task2/>}/>
        <Route path="/task3/*" element={<Task3/>}/>
      </Routes>
    </main>
  </>
}
