import React from 'react'
import '../styles/TodoForm.css'
import { useState } from 'react'


function TodoForm(props) {

    const [input, setInput] = useState('');

const handleChange = (e) => (
    setInput(e.target.value)
)

const handleSubmit = e => {
    e.preventDefault();

    //const newId = Math.floor(Math.random() * 1000) + 1; 
    let genId = crypto.randomUUID().slice(0, 8);

    const newTodo = {
        id: genId,
        text: input,
        isCompleted: false
    }
    
    props.onSubmit(newTodo); 
}


  return (
    <form className='todo-form-container' onSubmit={handleSubmit}>
        <input type="text" name='text' className='todo-input' placeholder='New TO-DO' onChange={handleChange}/>
        <button className='todo-button'>Add TO-DO</button>
    </form>
  )
}

export default TodoForm
