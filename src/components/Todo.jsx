import React from 'react'
import '../styles/Todo.css'
import { AiFillDelete } from "react-icons/ai";

function Todo( { id, text, isCompleted, completeTodo, deleteTodo } ) {
  return (
    <div className={isCompleted ? 'todo-text-container completed' : 'todo-text-container'}>
        <div className='todo-text-letters' onClick={() => completeTodo(id)}>
            {text}
        </div>
        <div className='todo-icon-container' onClick={() => deleteTodo(id)}>
            <AiFillDelete className='todo-icon' />
        </div>
    </div>
  )
}

export default Todo
