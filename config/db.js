// db.js
// 1. mysql2 모듈 불러오기
const mysql = require('mysql2');

// 2. 커넥션 풀(pool) 생성
const pool = mysql.createPool({
    host : 'localhost',     // MySQL 서버 주소
    port : 3306,            // MySQL 포트 (기본 3306)
    database : 'farmiq',    // 사용할 데이터베이스 이름
    user : 'root',          // DB 접속 계정명
    password : '1234',      // 비밀번호 (※ 실 서비스라면 .env 등 환경변수로 분리 권장)
    waitForConnections: true,   // 커넥션이 다 찼을 때, 대기열에서 기다리게 할지 설정 (실전 권장)
    connectionLimit: 10,        // 동시 접속 최대 커넥션 개수 (트래픽에 따라 적절히 조정)
    queueLimit: 0               // 연결 대기열 제한 (0이면 무제한)
    // connectTimeout: 10000,   // (추가 옵션) 커넥션 타임아웃(ms), 필요하면 주석 해제
});

// 3. (선택적) 커넥션 풀 연결 확인 쿼리
//    서버 실행 시, 아래 쿼리가 한 번 실행되어 콘솔에 연결 성공/실패가 즉시 표시됨
pool.query('SELECT 1', (err) => {
    if (err) {
        console.error('MySQL 연결 실패:', err.message);  // 연결 실패 시 빨간색 로그
    } else {
        console.log('MySQL 연결 성공!');                // 연결 성공 시 녹색 로그
    }
});

// 4. (선택적) 커넥션 풀 에러 발생 시 추가 알림 (실전 안전장치)
pool.on('error', (err) => {
    console.error('MySQL Pool 에러 발생:', err.message); // 연결 중간에 에러가 뜨면 즉시 알립니다.
});

// 5. 최종적으로 pool 객체를 내보내기
module.exports = pool;
