import React from 'react'
import TodoForm from './TodoForm'
import Todo from './Todo'
import { useState } from 'react';

function TodoList() {

    const [todos, setTodos] = useState([]);

    const addTodos = task => {
        console.log(task);
        if(task.text.length !== '' && task.text.length > 2) {
            task.text = task.text.trim();

            const updatedTodos = [task, ...todos];

            setTodos(updatedTodos);
        } else {
            alert('No puede existir una tarea vacía. Por favor agrega una tarea.')
        }
    }

    const deleteTodo = id => {
        const updatedTodos = todos.filter(task => task.id !== id)
        setTodos(updatedTodos)
    }

    const completeTodo = id => {
        const updatedTodos = todos.map(task => {
            if(task.id === id) {
                task.isCompleted = !task.isCompleted
            }
            return task
        })

        setTodos(updatedTodos);
    }

  return (
    <>
        <TodoForm onSubmit={addTodos} />
        <div className='todo-list-container'>
            {
                todos.map((task) => 
                    <Todo 
                        key={task.id}
                        id={task.id}
                        text={task.text}
                        isCompleted={task.isCompleted}
                        deleteTodo={deleteTodo}
                        completeTodo={completeTodo}
                    />
                )
            }
        </div>
    </>
    
  )
}

export default TodoList
