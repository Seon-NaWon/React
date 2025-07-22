import React from 'react'
import { useNavigate } from 'react-router-dom'


const ProHome = () => {
  //  e.target : 이벤트를 발생시킨 주체(태그)를 불러올 수 있다.
  const nav = useNavigate();
// 쿼리스트링 : 주소?key=value -> 앞에까진 주소고 뒤에는 ㅔ이터다 
  const tryDetail = (e)=>{
    console.log(e.target.value)
        nav(`/prodetail?num=${e.target.value}`)
       // nav('/prodetail?num=' + e.target.value)
  }

  //const tryDetail2 = ()=>{
    //    nav('/prodetail?num=2')
  //}

  return (
    <div>
        <button value = "1" onClick={tryDetail}>1번째 상세보기</button> <br></br>
        <hr></hr>
        <button value = "2" onClick={tryDetail}>2번째 상세보기</button> <br></br>
        <hr></hr>
        <button value = "3" onClick={tryDetail}>3번째 상세보기</button> <br></br>
    </div>
  )
}

export default ProHome