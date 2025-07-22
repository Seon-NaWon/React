import { useState } from "react"
import SubData from "./SubData"

const Data = () => {

    /* 목표 : 하위 컴포넌트에서 상위 컴포넌트로 값을 전달해보자. 
        - React는 기본적으로 단방향 데이터 흐름을 가지고 있기 때문에
        상위 => 하위로의 데이터 전달은 props를 통해 가능하지만
        하위 => 상위로의 데이터 전달은 불가하다.

        [하위 => 상위]
        1. 상위 컴포넌트에서 함수를 생성한다.     const changeData = ()=>{
        console.log('changeData 함수 호출')
    }
        2. 하위 컴포넌트한테 props로 함수를 전달한다.
        3. 하위 컴포넌트는 전달받은 함수의 매개변수에 값을 넣는다.
        4. 상위 컴포넌트로 넘어온 매개변수 값을 전역변수에 넣어서 사용한다. 

        ** 전역적으로 데이터를 관리할 수 있는 conext API나 redux를 활용하면 더욱 편하다.
        -> 리엑트 책에 393페이지에 context 설명 있고, 411페이지 까지 -> 하나의 예제를 천천히 풀어줌
        이 파트 하면서 하면 개념 빨리 익힐 수 있음
        좀 더 규모가 작은게 context
        규모가 큰게 redux 

    */
    // value라는 건 이 함수에서만 쓸 수 있음 
    // -> 전역 변수 
    
    const[text, setText] = useState("Data")
    const changeData = (value)=>{
        console.log('changeData 함수 호출', value)
        setText(value)
    }

  return (
    <div>
        {text}
        <hr></hr>
        <SubData changeData = {changeData}></SubData>

    </div>
  )
}

export default Data