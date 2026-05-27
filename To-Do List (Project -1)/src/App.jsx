import { useEffect, useRef, useState } from 'react'
import { v4 as uuidv4 } from 'uuid';
import './App.css'
import Navbar from './components/Navbar'


function App() {
  const [todo, setTodo] = useState('')
  const [todos, setTodos] = useState([])
  const myRef = useRef()

  useEffect(()=> {
    let todoString = localStorage.getItem("todos")
    if(todoString && todoString.length > 2){
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
    
  }, [])

  useEffect(() => {
    saveToLocalStorage();
  }, [todos])

 

  const saveToLocalStorage = ()=> {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const handleAdd = ()=> {
    setTodos([...todos, {id:uuidv4(), todo, isCompleted:false}])
    setTodo('')
  }

  const handleCheckBox = (e)=> {
    let id = e.target.name;
    let index = todos.findIndex((todo) => {
      return todo.id === id
    });
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
  }

  const handleEdit = (e, id)=> {
    if(todo !== ''){
      return
    }
    let editTodo = todos.filter((todo) => todo.id === id)
    setTodo(editTodo[0].todo)
    handleDlt(e, id)
    myRef.current.focus()
    
  }

  


  const handleDlt = (e, id)=> {
    let newTodos = todos.filter((todo) => {
      return todo.id !== id
    })
    setTodos(newTodos)
  }

  const handleKeyPress = (e)=> {
    if(e.key === 'Enter'){
      handleAdd()
    }
  }

  return (
    <>
      <Navbar/>
      <div className='bg-teal-100 m-10 rounded-xl p-5 flex flex-col gap-6 w-[40%] mx-auto'>
        <div className='add-todo bg-red-300 rounded-xl p-5 flex flex-col gap-3'>
          <h2 className='font-semibold text-xl'>Add Todo</h2>
          <div className='flex items-center justify-between gap-4'>
            <input onChange={(e)=> {
              setTodo(e.target.value)
            }} onKeyDown={handleKeyPress} className='w-full outline-none border-none rounded-xl py-2 px-3' type="text" value={todo} autoFocus placeholder='Enter your Todo' ref={myRef}/>
            <button onClick={handleAdd} className='bg-red-800 px-7 py-2 text-white rounded-xl hover:bg-red-600 active:bg-red-600'>Save</button>
          </div>
        </div>
        <div className='your-todos bg-emerald-300 rounded-xl p-5 flex flex-col gap-3'>
          <h2 className='font-semibold text-xl pb-3 border-b-2 border-black'>Your Todos</h2>
          <div className='rounded-xl flex flex-col gap-4'>
            {todos.length === 0 && <div className='text-white'>Nothing Here!</div>}
            {todos.map((todo) => {
              return <div key={todo.id} className='bg-white h-10 rounded-xl flex items-center justify-between px-3 gap-4'>
              <input className='transform scale-150' onChange={handleCheckBox} type="checkbox" name={todo.id} checked={todo.isCompleted}/>
              <div className={`w-full overflow-hidden text-ellipsis whitespace-nowrap ${todo.isCompleted ? 'line-through' : ''}`}>{todo.todo}</div>
              <div className='flex items-center gap-2'>
                <button onClick={(e) => {handleEdit(e, todo.id)}} className='bg-blue-500 text-white px-2 rounded-md hover:bg-blue-800 active:bg-blue-800'>Edit</button>
                <button onClick={(e) => {
                  let sure = confirm('Do you really want to delete this item?')
                  if(!sure){
                    return
                  }
                  handleDlt(e, todo.id)
                  }} className='bg-red-600 text-white px-2 rounded-md hover:bg-red-800 active:bg-red-800'>Delete</button>
              </div>
            </div>
            })}
            
            
            
          </div>
        </div>
      </div>
    </>
  )
}

export default App
