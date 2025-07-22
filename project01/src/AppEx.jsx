function AppEx (){

    // 1. 사용자에게 이름을 입력받는다(변수 : userName)
    // 2. 현재 날짜를 가지고 온다. (변수 : today)
    let today = new Date()
    console.log('현재 날짜 :', today.toLocaleDateString)
    // 3. 현재 날짜에서 월만 빼오기 (변수 : month)
    console.log('월 :', today.getMonth()+1)
    let month = today.getMonth()+1
    // 4. 조건에 따라 계절을 정의하기 (변수 : season)
    //      3~5 봄, 6~8 여름, 9~11 가을 12 ~2 겨울
    // 5. 테스트용으로 console창에 1~4번까지의 결과 출력
    // [결과창]
    // h1 \=> 2025.07.08
    // 수평성 hr
    // h3 => 000님 지금은 여름입니다. 좋은 하루 보내세요. 

    let userName = prompt('이름을 입력하세요')
   // if(month >=3 && month <=5)
    let season = ""

   if(parseInt(month/3) ===1 ){
       season = "봄"
    } else if(parseInt(month/3) ===2){
        season = "여름"
    } else if (parseInt(month/3) ===3){
        season = "가을"
    } else {
        season = "겨울"
    }

    console.log(userName, month, season)

    return(
        
        <div>AppEx
            <h1>{today.toLocaleDateString()}</h1>
            <hr/>
             <h3>{userName}님 지금은 {season}입니다. 좋은 하루 보내세요.</h3>
        </div>
      
    )
}

export default AppEx