const express = require('express');
const router = express.Router();
const db = require('../config/db'); // db.js 불러오기

// -----------------------------
// 실제 회원가입 정보 DB에 저장
// -----------------------------
router.post('/', (req, res) => {
  // (1) 프론트엔드(React)에서 넘긴 회원가입 데이터 구조분해 (수정/추가)
  const {
    corpName,
    manager,
    phone,
    email,
    address,
    id,
    pw,
   
  } = req.body;


  // encryptPw = pw aria key 를 통해서 암호화진행
  // ? 대신에 encrtptPW 넣는 식으로 ?
   
  // (2) MySQL에 INSERT 쿼리 작성 (수정/추가)
  const sql = `
    INSERT INTO USERS 
      (CORPNAME, MANAGER, PHONE, EMAIL, ADDRESS, ID, PW)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  // (3) 쿼리 실행 및 응답 (수정/추가)
  db.query(
    sql,
    [corpName, manager, phone, email, address, id, pw],
    (err, result) => {
      if (err) {
        // (3-1) INSERT 실패(예: 이미 존재하는 아이디 등) 시 에러 로그 및 실패 응답 (수정/추가)
        console.error('회원가입 DB 삽입 실패:', err.message);
        return res.status(500).json({
          success: false,
          msg: '회원가입 DB 저장 실패',
          error: err.message
        });
      }
      // (3-2) 성공 시 응답 (수정/추가)
      res.json({
        success: true,
        msg: "회원가입 성공!"
      });
    }
  );
});

module.exports = router;