import React from 'react'
import { useState } from 'react';
// useState :  state 변수를 만들 수 있는 리엑트 기능(Hook)

const MyState = () => {
    // let -> 사용자의 로직에 처리되는 일반 변수
    let num =0;
    // state 변수 :화면적인 요소를 다룰 변수 
    // numState : state 변수
    // setNumState : state 변수를 바꿀 수 있는 기능 
    // useState()->() 안에는 초기값
    const [numState, setNumState] = useState(0);

    function plus(){
       //num++
     //   console.log(num)
        setNumState(numState+1)
    }

  return (
    <div>
        <h1>{numState}</h1>
        <button onClick={plus}>PLUS</button>
    </div>
  )
}

export default MyState