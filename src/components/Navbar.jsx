import React from 'react'
import { LuListTodo } from "react-icons/lu";

const Navbar = () => {
  return (
    <nav className='flex p-1 justify-between bg-slate-600 lg:p-3 text-white items-center'>
      <div className="logo">
        <span className='font-bold text-xl mx-8 flex items-center gap-2'> <span className='cursor-pointer'> <LuListTodo /> </span> Todo App</span>
      </div>
      <ul className='flex gap-8 mx-9'>
        <li className='cursor-pointer flex items-center align-middle hover:bg-slate-900 rounded-lg p-2'>Home</li>
        <li className='cursor-pointer hover:bg-slate-900 rounded-lg p-2'>Your Tasks</li>
      </ul>
    </nav>
  )
}

export default Navbar
