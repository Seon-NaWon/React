import React from 'react'
import '../todo.css'

const Todoself = () => {
  return (
    <div className='todo-container'>
        <h1>Todo List</h1>
        <div className='list-container'>
            <ul className='list-item'>
                <li>
                    <input type='checkbox'></input>
                    <label>
                        <span className='todo-text'>물 2L 마시기</span>
                    </label>
                    <button>Delete</button>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default Todoself