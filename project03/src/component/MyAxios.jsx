import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'


const MyAxios = () => {

  // 1. 맨 처음 페이지에 들어가게 되면 2020년 01월 01일 기준으로 영화 데이터 출력 
  // useEffect : 맨 처음 랜더링되었을 때(이건 없앨 수 없음 무조건적으로 포함), 재랜더링 되었을 떄(state 값이 바뀌었을 때) 실행
  useEffect(()=>{
      axios({
        // url : 통신할 서버의 주소
        url : '	http://kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=888d5987c58e00e7a38c862ab289b287&targetDt=20200101'
        , method : 'GET'
    })
    .then((res)=>{
        // res : 통신으로 받아온 데이터(서버 응답 데이터)
        // 통신 성공시 실행할 로직 
        
        console.log('통신성공')
        console.log(res)
        console.log(res.data.boxOfficeResult.boxofficeType)
        console.log(res.data.boxOfficeResult.dailyBoxOfficeList[0].movieNm)

        setMovieData(res.data.boxOfficeResult.dailyBoxOfficeList)
        
       // setMovieList(res.data.boxOfficeResult.dailyBoxOfficeList)
    })
  },[])
  
 const[movieRank, setMovieRank] = useState('')
 const[movieName, setMovieName] = useState('')
 const[inputDate, setInputDate] = useState('')
 //let movieData =[];
 const [movieList ,setMovieList] = useState([])
 const [movieData, setMovieData] = useState([])

 // let num = 10;
 const getData = ()=>{
    // axios 사용해서 데이터 가져오기
    axios({
        // url : 통신할 서버의 주소
        url : '	http://kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=888d5987c58e00e7a38c862ab289b287&targetDt='+inputDate
        , method : 'GET'
    })
    .then((res)=>{
        // res : 통신으로 받아온 데이터(서버 응답 데이터)
        // 통신 성공시 실행할 로직 
        
      //  console.log('통신성공')
     //   console.log(res)
      //  console.log(res.data.boxOfficeResult.boxofficeType)
       // console.log(res.data.boxOfficeResult.dailyBoxOfficeList[0].movieNm)

        setMovieData(res.data.boxOfficeResult.dailyBoxOfficeList)
      
        
        
       // setMovieList(res.data.boxOfficeResult.dailyBoxOfficeList)
    })
 }
  return (
    <div>
        <h1>영화 데이터 비동기 통신(Axios)</h1>
        <input onChange={(e)=>{
            setInputDate(e.target.value)}}></input>
        <button onClick={getData}>데이터 가져오기</button>
        <table border={1}>
            <tr>
                <td>영화 순위</td>
                <td>제목</td>
                <td>개봉일</td>
            </tr>
           

            {/*출력은 안됨 -> 왜? 일반변수 -> 값이 바뀌어도 바뀐값은 출력이 안됨 -> state로 해야 함 
            JSX 에서 숫자, 문자열, 날짜 는 바로 출력 가능한데
              객체는 출력 불가능  
            
            
                [
                  {movieNm : "미션 임파서블",
                   rank : 1,
                   openDt : '2020-01-01'},
                  {},
                    .
                    . 

                ]
            
            movieList.map(item => <tr key={item}>
                <td></td>
                <td></td>
                <td></td>
            </tr>)*/}
            {/*map :배열 안에 있는 요소를 완전히 순차적으로 접근해서 모든 항목의 데이터를 원하는 형식으로 
                    바꿔주는 함수  
              item : map함수를 통해서 접근한 배열의 요소 
              index : item에 대응되는 배열의 인덱스
            */}
            {movieData.map((item, index)=>
              <tr key={index}>
                <td>{item.rank}</td>
                <td>{item.movieNm}</td>
                <td>{item.openDt}</td>
              </tr>
            )}
            
        </table>
    </div>
  )
}

export default MyAxios