import React, { useState } from 'react'
import '../todo.css'

const Todo = () => {

    //  할일들을 모아두는 배열 - 실시간으로 변동되기에 state로 넣어줌 
    const [todos, setTodos] = useState([
        
    ])

    // map 함수로 반복 해야 하는 대상 li
    // 미션1. todos에 있는 배열로 li태그를 반복 렌더링 해보자 (map)
    //       completed는 의식 x, text만 잘 띄워주면 
    
    // 미션 2. 할 일 추가하기
    // 2-1) 사용자가 input에 입력한 텍스트를 어딘가에 보관
    const [newTodoText, setNewTodoText] = useState('')

    // 2-2) todos 배열에 객체를 추가
    //         - text : 2-1 내용 / completed :false / key : 전에 있던 key +1
    const handleTodoAdd = ()=>{ 
         console.log('handleTodoAdd 함수 호출!', newTodoText)
        // console.log('key값', todos[todos.length-1].key+1) -> 기존 거 없으면 오류남

         // 2 spread 문법 : 객체의 모든 속성과 값을 펼쳐서 사용하도록 하는 문법
         //              => "지금 있는 그 상태" 를 의미 (... 배열이름, 객체 이름 )
         setTodos([ ...todos,
            {text : newTodoText,
             completed : false,
             key : todos.length ? todos[todos.length-1].key+1 :1
            }
         ])
         setNewTodoText("")
    }
    

    // 미션3. 할 일 삭제 하기
    // 3-1) Delete 라는 버튼을 눌렀을 때 사용자가 누른 "그 할 일을 삭제 
    //      -> key 값을 추출  // 인덱스로 하면 안되는 이유 : 0을 지우면 밑에 것들이 올라와서 0이 됨 -> 인덱스틑 유동적이기데
    // 3-2) 그 key 값에 해당하는 할 일을 찾아서 삭제 - filter 

    // 함수 호출 시 
    // - 단순 호출 : onClick = {handleTodoDelete}
    // - 매개 변수를 통해 값 전ㄷ라 : handleTodoDelete ('abc')
    //   onClick = {()=>{handleTodoDelete('abc')}}


    const handleTodoDelete = (key) =>{
        console.log('handleTodoDelete 함수 호출 ', key)
        let filteredTodos = todos.filter(item => item.key !== key)
        console.log('filteredTodos', filteredTodos)
        setTodos(filteredTodos)
    }

    // 미션 4. 할일 완료/ 미완료 체크하기
    // - 할 일을 삭제하는 것과 달리, 객체 안에 있는 속성에 대한 값을 변경 false -> true로 : find 사용 
    const handeleTodoToggle = (key)=>{
        console.log('handeleTodoToggle 함수 호출!', key)

        let targetTodo = todos.find(item => item.key === key)
        console.log('targerTodo', targetTodo)

        if(targetTodo){
            targetTodo.completed = !targetTodo.completed // 현재 내 값의 반대로 !(앞에 한 거)
            setTodos([...todos])
        }
    }


  return (
    <div className='todo-container'>
        <h1>Todo List</h1>
        <div className='list-container'>
            <ul className='list-item'>
                {todos.map(item =>(
                    <li key={item.key}>
                     <input 
                        onChange={()=>{handeleTodoToggle(item.key)}}
                        type='checkbox'></input>
                    <label style={{
                        textDecoration : item.completed ? 'line-through' : 'none'
                    }}>
                        <span className='todo-text'>{item.text}</span>
                    </label>
                    <button onClick={()=>{  
                        handleTodoDelete(item.key)
                    }}>Delete</button>
                </li>
                ))}
                
            </ul>

            <div>
                <input 
                    value={newTodoText}
                    type='text'
                    onChange={(e)=>{
                                setNewTodoText(e.target.value)
                    }}
                ></input>
                <button onClick={handleTodoAdd}>Add</button>
            </div>
        </div>
    </div>
  )
}

export default Todo