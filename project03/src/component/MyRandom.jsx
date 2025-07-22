import React from 'react'
import { useState, useEffect } from 'react'

const MyRandom = () => {
    let comRanNum = parseInt(Math.random()*50)+1
 //   console.log(comRanNum)

    const[inputNum, setInputNum] = useState('')

    // setState 함수가 실행되면 재렌더링 된다.
    // --> 컴포넌트 함수가 재실행 된다.
    // --> 주의! state 값은 재렌더링에 영향을 안받는다.
    const[ranNum, setranNum] =useState(comRanNum)
    console.log(ranNum)

    // 1. random 수를 생성 1~50 사이의 숫자
  //  Math.random() // -> 0<랜덤<1
   // Math.random()*10 // -> 0<랜덤<10
  //  parseInt(Math.random()*10) // 0, 1, 2, 3,4 ,5,6,7,8,9
  //  parseInt(Math.random()*10)+1 // 1, 2, 3,4 ,5,6,7,8,9,10

    const [chance, setChance] = useState(5)
    const [hint, setHint] = useState('')

    // 2. 추측이라는 버튼 클릭시 input 태그에 적은 숙자와 random  숫자 비교 
    const gameStart = () =>{
        // input 태그에 적은 숫자와 random 숫자 비교 
        // inputNum 과 comRanNum 
        if(inputNum > ranNum){
            
            setHint('더 작은 숫자 입력해주세요')
        } else if (inputNum < ranNum){
            
            setHint('더 큰 숫자 입력해주세요')
        } 
        setChance(chance-1)
       
        // setState 실행 위치 -> 클로즈 함수
    }
 
    const [result, setResult] = useState('')
    // useEffect : 화면 내용이 바뀌면(state값이 바뀌면 실행하겠다.)
    // 맨 처음 화면이 띄워졌을 때, state 값이 바뀌었을 때 실행 
    useEffect(()=>{
         if(chance>=0){
            if(inputNum == ranNum){
                setResult('정답')
            }
        }
        else {
            setResult('기회 소진')
        }
    }, [chance])

    // 3. 비교시 입력한 숫자가 더 크다면 기회를 -1, hint : 더 작은 숫자 입력해주세요
    // 4. 비교시 입력한 숫자가 더 작다면 기회를 -1, hint : 더 큰 숫자 입력해주세요
    // 총 기회 수는 : 5번 
    // 5. 5번 안에 맞췄을 때만 결과로 '정답'
    // 6. 5번을 넘었다면 결과로 '땡'


  /*  const[random, setRandom] = useState('')
  //  const newRandomNum = ()=>{
  //      parseInt(Math.random()*50)
  //       console.log(newRandomNum)
  //  }
   // const[newNum, setNewNum] = useState('')

  //  const handleNewNum = ()=>{
  //      console.log('handleNewNum 함수 호출', newNum)
   }*/

  return (
    <div>
        <h1>1~50랜덤 수 맞추기</h1>
        <p>기회 : {chance}</p>
        {/*e : 이벤트 객체(이벤트가 발생한 모든 정보) 
           e.target :  이벤트를 발생시킨 주체*/}
        <input 
            onChange={(e)=>{
            setInputNum(e.target.value)}}></input>
        <button onClick={gameStart}>추측</button>
        <p>hint : {hint}</p>
        <h1>결과 : {result}</h1>
    </div>
  )
}

export default MyRandom