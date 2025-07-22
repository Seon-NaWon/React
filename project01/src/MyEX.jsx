// rafce--> 컴포넌트 생성 단축키
import React from 'react'

const MyEX = () => {
  // 1. 사용자로부터 월~일요일을 입력받는다.
  // 2. 월요일을 제외한 다른 요일이 입력되었다면 검은색(기본) 글씨로 출력
  // 3. 월요일이 입력되었다면 빨간색 글씨로 출력 
  //let day;

  
  let day = prompt("요일을 입력해주세요");
  let myColor = 'black';
 // let divStyle=''
  if(day === "월요일"){
      myColor = 'red'
  } 
  
  let myStyle = {
      color : myColor
  }
  return (
    <div>
      <h1 style={myStyle}>{day}</h1>
    </div>
  )
}

export default MyEX