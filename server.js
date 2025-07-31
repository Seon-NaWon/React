// 1. express 모듈(웹 서버, 라우터 주요 기능 제공) 불러오기
const express = require('express');

// 2. cors 모듈(다른 도메인/포트의 프론트엔드 요청 허용) 불러오기
const cors = require('cors');

// 3. express 앱 서버 인스턴스 생성 (모든 서버 기능의 중심 객체)
const app = express();

// --- 미들웨어 설정 ---
// 4. CORS 미들웨어 등록 (프론트엔드와 백엔드가 포트/도메인 다를 때 교차 요청 허용)
app.use(cors());

// 5. express.json() 미들웨어 등록 (클라이언트에서 보내는 JSON 형식 body 데이터 파싱)
app.use(express.json());

// --- 라우터 불러오기 ---
// 6. login 라우터 모듈 불러오기 (routes/login.js - 로그인 관련 API 분리)
const loginRouter = require('./routes/login');

// 7. signup 라우터 모듈 불러오기 (routes/signup.js - 회원가입 관련 API 분리)
const signupRouter = require('./routes/signup');

// chatbot 라우터 모듈 불러오기 (chatbot 추가)
const chatRouter = require('./routes/chat');

// [★추가] 날씨 라우터 모듈 불러오기
const weatherRouter = require('./routes/weather');   // 파일 경로와 파일명 맞게!

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger'); // 실제 swagger 설정 위치


// --- 라우터 연결 ---
// 8. '/api/login' 경로에 loginRouter를 연결
//    즉, /api/login으로 시작하는 모든 요청(POST 등)은 loginRouter에서 처리하게 됨
app.use('/api/login', loginRouter);

// 9. '/api/signup' 경로에 signupRouter를 연결
//    즉, /api/signup으로 시작하는 모든 요청은 signupRouter에서 처리하게 됨
app.use('/api/signup', signupRouter);

// '/api/chat' 경로에 chatRouter를 연결
//     즉, /api/chat으로 시작하는 POST 요청은 chatRouter에서 처리하게 됨
app.use('/api/chat', chatRouter);

// [★추가] 날씨 API 라우터 연결
app.use('/api/weather', weatherRouter);   // 이 한 줄만 추가하면 weather.js 모듈이 /api/weather 경로에 연결!

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// --- (테스트용 기본 라우트) ---
// 10. 서버 루트('/')로 GET 요청이 왔을 때 '서버 실행 중!'이라는 메시지 응답
//     주로 서버가 구동 중인지 즉시 확인할 때 사용
app.get('/', (req, res) => {
  res.send('서버 실행 중! (기본 라우트)');
});

// --- 서버 실행 ---
// 11. 사용할 포트 번호를 상수로 선언 (여기서는 3001번)
const PORT = 8090;

// 12. 서버 구동을 시작 (클라이언트 요청을 받기 시작)
//     listen의 첫 번째 인자는 포트, 두 번째는 서버 실행 직후 실행될 함수(콜백)
app.listen(PORT, '0.0.0.0',() => {
  // 서버 실행 시 콘솔에 표시
  console.log(`서버가 http://localhost:${PORT} 에서 실행 중`);
});
