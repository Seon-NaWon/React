import React, { useState } from 'react'
import img1 from '../img/img1.jpg'
// import {likeNum} from 'react';

const MyInsta = () => {

    /* React에서 이미지를 띄우는 방법 3가지
      1. 외부 주소 사용(이미지 주소 복사해서 사용)
      2. src 폴더 사용
      - import 별칭 from '경로'
      - 장점 : 경로 처리에 유리하다 
      - 단점 : 여러 개의 이미지를 한번에 가져올 때 불편함
      - 로고나 컴포넌트에 늘 떠있는 이미지를 사용할 때 추천

      3. public 폴더 사용
      - public 폴더는 폴더 그 자체로 이미 서버롸 통신 중
      - public 폴더는 자료를 보관하는 것 만으로도 이미 본인의 주소가 생김
       => "http://localhost:5173/img/img2.PNG"
       => "/img/img2.png" (생략 가능)
       - 장점 : 동적 접근이 쉽다. 파일 변경에 용이함
       - 단점 : 불필요하세 public 폴더의 파일들이 노출
              => 민감한 파일, 사내 중요 이미지 등 보안이 필요한 이미지X
                경로 오류가 있더라도 배포단계에서 잡아내지 못함 

    */
    // 실습 문제 가이드 
    // 1. 하트를 클릭했을 때 실행될 함수 handleLike 생성
    //    - onClick

    // 2. handleLike 실행 시 
    // 2-1) 흰색 하트 : 흰색 -> 빨간색 / 0 ->1
    // 2-2) 빨간색 하트 : 빨간생 -> 흰색 / 1->0

    // 조건 : 값이 바뀔 때바다 화면이 바로바로 바뀌어야 함
    // 변수 쓰지 말고 state 쓰기 - emoji(하트기호), likeNum(숫자)
    // if 문 사용 
    const [likeNum, setLikeNum] = useState(0)
    const [emoji, setEmoji] = useState('🤍')

    const handleLike = ()=>{
        if(likeNum === 0){
          setLikeNum(1)
          setEmoji('❤')
        } else {
          setLikeNum(0)
          setEmoji('🤍')
        }
    }
   
   // let emoji = '🤍';
  // const [likeNum, setLikeNum] = useState(0);

  //  function hadeleLike () {
   //   if (emoji === '🤍') {
   //       emoji = '❤'
    //      setLikeNum(likeNum = 1) 
   //   } else {
    //    setLikeNum(likeNum = 0)
    //  }
   // }


  return (
    <div>
      {/*<img width='300px' src={img1}></img>*/}
      <img width='300px' src={"http://localhost:5173/img/img2.PNG"}></img>

      <p>
         <span onClick={handleLike}>{emoji}</span>
         {" "} 
         좋아요
         <span>{likeNum}</span>
         개
      </p>
    </div>
  )
}

export default MyInsta