import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import {addTodo} from '../Utils/TodoSlice'

const AddTodo = () => {
    const [input,setInput] = useState("")

    const dispatch = useDispatch()
    
    const handleSubmit = (e) => {
        e.preventDefault()
        dispatch(addTodo(input))
        setInput("")
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text" value={input} placeholder='type task to add in list...' onChange={(e) => setInput(e.target.value)} />
            <button type='submit'>Add Task</button>
        </form>
    </div>
  )
}

export default AddTodo