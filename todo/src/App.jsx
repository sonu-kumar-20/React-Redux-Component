import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {useDispatch,useSelector} from 'react-redux'
import { addTodo,deleteTodo } from './slice/todoSlice'
import {v4 as uuid} from 'uuid'
function App() {
  const [inputText, setInputText] = useState(0)
  const dispatch = useDispatch();
  

  const {todos} = useSelector(state => state.todos);
  console.log(todos);
  const onAddClick=() =>{
    dispatch(addTodo({
      id: uuid(),
      todo:inputText 
    }))
    setInputText('');
  }
  
  const ondeteClick =(id) =>{
    dispatch(deleteTodo(id));
  }


  return (
    <>
    <div className='w-screen h-screen'> <h1 className="text-3xl font-bold underline text-red-500">
  Todo Web App
</h1>
<div >
  <input type="text" value={inputText} onChange={(e)=>setInputText(e.target.value)} placeholder='Enter your job...'/> 
  <button onClick={onAddClick}>Add</button>
</div>
     
     {
      todos?.length>0 && todos.map(todo=>(
         
          <div>
            <span>{todo.todo}</span>
             <button onClick={()=>ondeteClick(todo.id)}>Delete</button>
          </div>

      ))
     }
</div>



    </>
  )
}

export default App
