import React from 'react'
import { useState, useEffect } from 'react'

const MyRandom = () => {
  let comRanNum = parseInt(Math.random()*50)+1

  const[inputNum, setInputNum] = useState('')

  const[ranNum, setranNum] =useState(comRanNum)
  console.log(ranNum)

  const [chance, setChance] = useState(5)
  const [hint, setHint] = useState('')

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
  

  return (
    <div>
      <h1>1~50 랜덤 숫자 맞추기 </h1>
      <p>기회 : {chance}</p>
        {/*e : 이벤트 객체(이벤트가 발생한 모든 정보) 
           e.target :  이벤트를 발생시킨 주체*/}
        <input 
            onChange={(e)=>{
            setInputNum(e.target.value)}}></input>
        <button onClick={gameStart}>추측</button>
        <p>hint : {hint}</p>
        <h1>{result}</h1>
    </div>
  )
}

export default MyRandom