import React from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { removeTodo } from '../Utils/TodoSlice'

const TodosList = () => {
    const todos = useSelector(s => s.todos)
    const dispatch = useDispatch()
  return (
    <>
    <div>
        Todos
    </div>
    <div>
        {
            todos.map((todo) => (
                <li key={todo.id}>
                    {todo.text}
                    <button onClick={() => dispatch(removeTodo())}>Delete</button>
                </li>
            ))
        }
    </div>
    </>
  )
}

export default TodosList