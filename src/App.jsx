import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FiEdit } from "react-icons/fi";
import { MdDelete } from "react-icons/md";


function App() {
  const [todo, settodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(false)
  useEffect(() => {
    let t = localStorage.getItem("todos");
    if (t) {
      setTodos(JSON.parse(t))
    }
  }, [])

  const saveTodo = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const handleShowFinished = () => {
    setshowFinished(!showFinished)
  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    settodo("")
    saveTodo();
  }
  const handleEdit = (e, id) => {
    let t = todos.filter(item => item.id === id);
    settodo(t[0].todo);
    setTodos(todos.filter(item => item.id !== id))
    saveTodo();
  }
  const handleDelete = (e, id) => {
    alert("Are you sure you want to delete this todo?");
    if (window.confirm("Are you sure you want to delete this todo?")) {
      setTodos(todos.filter(item => item.id !== id))
      saveTodo();
    }
  }
  const handleChange = (e) => {
    settodo(e.target.value)
  }
  const handleCheckbox = (e) => {
    let id = e.target.name;
    todos.filter(item => {
      if (item.id === id) {
        item.isCompleted = !item.isCompleted
      }
    })
    setTodos([...todos])
    saveTodo();
  }


  return (
    <>
      <Navbar />
      <div className="lg:container lg:mx-auto bg-slate-300 my-5 p-5 rounded-xl min-h-[60vh] w-full lg:w-3/4">
        <div>
          <h1 className='text-3xl font-bold text-center mb-3'>Todo App - Manage your Task in one place</h1>
        </div>
        <h2 className='text-xl font-bold'>Add a Todo</h2>
        <div className="addTodo flex items-center mb-4">
          <input onChange={handleChange} value={todo} className='w-full rounded-lg px-2 py-1 bg-gray-500 hover:bg-slate-900 text-white border-[1px] border-slate-600 border-collapse' type="text" placeholder="Enter a new todo..." />
          <button onClick={handleAdd} disabled={todo.trim() === "" || todo.trim().length < 3} className='bg-slate-700 disabled:bg-slate-400 disabled:font-semibold hover:bg-slate-950 p-2 py-1 text-sm mx-5 rounded-lg text-white font-bold'>Save</button>
        </div>
        <div className="sf min-h-[50px] flex items-center mb-4">
          <input type="checkbox" name="showFinished" id="showFinished" checked={showFinished} onChange={handleShowFinished} className='cursor-pointer' /> 
          <label htmlFor="showFinished" className='ml-2'>Show Finished</label>
        </div>
        <div className="divider border-t-[1px] border-slate-600 my-4 opacity-35"></div>
        <h3 className='text-xl font-bold'>Your todo list</h3>
        <div className="todos">
          {todos.length === 0 && <div className='text-center flex justify-center items-center text-gray-700 font-bold min-h-[30vh]'>No todo yet. Add some!</div>}
          {todos.map(item => {
            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex w-full my-4 justify-between items-center ">
              <div className='flex gap-5'>
                <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id="" className='cursor-pointer' />
                <div className={item.isCompleted ? "line-through text-gray-700 font-bold" : "font-bold"}>{item.todo}</div>
              </div>
              <div className="buttons flex h-full">
                <button onClick={(e) => { handleEdit(e, item.id) }} className='bg-slate-500 hover:bg-slate-800 p-2 py-1 text-sm mx-2 rounded-lg text-white font-bold'><FiEdit /></button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-red-500 hover:bg-red-800 p-2 py-1 text-sm mx-2 rounded-lg text-white font-bold'><MdDelete /></button>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
