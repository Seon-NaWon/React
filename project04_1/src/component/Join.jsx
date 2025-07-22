import React from 'react'
import { useState } from 'react';

import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Join = () => {

    const nav = useNavigate();

    const[inputId, setInputId] = useState('')
    const[inputPw, setInputPw] = useState('')
    const[inputName, setInputName] = useState('')
    const[inputMbti, setInputMbti] = useState('')
    const[inputSong, setInputSong] = useState('')

    const tryJoin = ()=>{
        // 사용자가 입력한 id, pw, nick
        // 쿼리스트링으로 주소에 추가해주자!
        // 쿼리스트링 구조 : 주소!key=value 가 기본 구조
        // 여러 개 쌍 -> 주소!key=value&key=value
        axios({
          url : 'http://localhost:3001/user/join',
          method : 'post' , // 이 부분을 정의하지 않므녀 get 방식 -> 기본값 이기에 
          data :{
            id : inputId, 
            pw : inputPw,
            name : inputName,
            mbti : inputMbti,
            song : inputSong
          }
        })
        .then((res)=>{
          // 통신 후 실행시킬 로직
          console.log(res)
          // 회원가입에 성공했다면 -> 로그인 페이지
          if(res.data == 1){
            nav('/login')
          }
          else {
            alert('회원가입 실패')
          }
          // 회원가입에 실패했다면 -> alert로 ("회원가입 실패")
        })
       // 연결을 위해 주석 nav(`/login?id=${inputId}&pw=${inputPw}&nick=${inputNick}`)
    }

  return (
    <div>
        <h1>즐거운 React 수업</h1>
        <br></br>
        <h1>회원가입 페이지 입니다.</h1>
        <br></br>
        ID : <input onChange={(e)=>setInputId(e.target.value)}></input> <br/>
        PW : <input onChange={(e)=>setInputPw(e.target.value)}></input> <br/>
        NAME : <input onChange={(e)=>setInputName(e.target.value)}></input> 
        <br/>
        MBTI : <input onChange={(e)=>setInputMbti(e.target.value)}></input>
        <br></br>
        SONG : <input onChange={(e)=>setInputSong(e.target.value)}></input>
        <br></br>
        <button onClick={tryJoin}>JOIN</button> 
        {/*<button>초기화</button>*/}
    </div>
  )
}

export default Join