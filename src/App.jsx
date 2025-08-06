import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [todo, setTodo] = useState([])
  const [value, setValue] = useState('')


  const handleChange = (event)=> {
    setValue(event.target.value)
  }

  const handleAdd = ()=> {
    setTodo(previous=> {
      return [...previous, value]
    })
  }
  return (
    <div>
      <input type="text" value={value} onChange={handleChange} />
      <button onClick={handleAdd}>Add Todo</button>

      <ul>
        {todo.map((item)=> {
          return <li>{item}</li>
        })}
      </ul>
    </div>
  )
}

export default App
