import React from 'react'

import { useNavigate } from 'react-router-dom'
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios'



const Login = () => {
  const[query, setQuery] = useSearchParams();
  console.log(query.get("id"))
  console.log(query.get("pw"))
  console.log(query.get("nick"))

const[data, setData] = useState('test')
  
  
// 주소값을 통해 이동할 수 있는 기능을 물려주겠다.
  const nav = useNavigate();

  
  const[loginId, setLoginId] = useState('')
  const[loginPw, setLoginPw] = useState('')

    const tryLogin = ()=>{

        // 연결 1. 사용자가 입력한 id, pw -> node 서버로 전송
        axios({
          url : 'http://localhost:3001/user/login',
          method : 'post',
          data : {
            id : loginId,
            pw : loginPw
          }
        })
        .then((res)=>{
          if(res.data ==1){
            nav('/LoginS')
          }
          else{ nav('/LoginF')}
        })
        // 2. 노드 서버에서는 넘겨받은 id, pw가 db에 있다면
        // 1을 반환 -> LoginS
        // 넘겨받은 id, pw 가 없다면 
        // 0을 반환 -> LoginF 페이지로  


      // 물려받은 주소 이동 기능을 사용하겠다!

      //1. 사용자가 입력한 ID, PW 가져오기
      //2. 사용자가 입력한 ID와 회원가입할 때 입력한 ID가 같고, 
      // 사용자가 입력한 PW와 회원가입할 때 입력한 PW가 같다면
      //  로그인 성공 입니다. 알림창(alert) 출력
     // if(loginId == query.get("id") && loginPw == query.get("pw")){
        // alert('로그인 성공')
        // 로그인 성공 페이지로 이동 코드
    //    nav(`/logins?nick=${query.get('nick')}`)
    //  }
    //  else {
        //alert('로그인 실패')
        // 로그인 실패 페이지로 이동 코드
    //    nav('/loginf')
    //  }
     
      
      
      // 사용자가 입력한 것과 회원가입할 때 입력한 것이 둘 중 하나라도 다르다면
      // '로그인 실패 알림창 출력
       // nav('/random')
    }

  return (
    <div>
      <h1>즐거운 React 수업</h1> <br></br>
      ID : <input onChange={(e)=>setLoginId(e.target.value)}></input> <br/>
      PW : <input onChange={(e)=>setLoginPw(e.target.value)}></input> <br/>
      <button onClick={tryLogin}>로그인 시도</button>
    </div>
  )
}

export default Login