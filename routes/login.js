const express = require('express');
const router = express.Router();
const db = require('../config/db'); // db.js 위치에 따라 경로 수정

/**
 * @swagger
 * /api/login:
 *   post:
 *     summary: 사용자 로그인
 *     description: 아이디(ID)와 비밀번호(PW)를 받아 로그인을 수행합니다.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id
 *               - pw
 *             properties:
 *               id:
 *                 type: string
 *                 description: 사용자 아이디
 *               pw:
 *                 type: string
 *                 description: 비밀번호(평문 또는 암호화)
 *           example:
 *             id: "hong123"
 *             pw: "testpw123!"
 *     responses:
 *       200:
 *         description: 로그인 결과
 *         content:
 *           application/json:
 *             schema:
 *               oneOf:
 *                 - type: object
 *                   properties:
 *                     success:
 *                       type: boolean
 *                       example: true
 *                     msg:
 *                       type: string
 *                       example: 로그인 성공!
 *                 - type: object
 *                   properties:
 *                     success:
 *                       type: boolean
 *                       example: false
 *                     msg:
 *                       type: string
 *                       example: 존재하지 않는 아이디입니다.
 *       500:
 *         description: DB 연결 또는 조회 오류 (서버 에러)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 msg:
 *                   type: string
 *                   example: DB 연결 또는 조회 오류
 *                 error:
 *                   type: string
 *                   example: "Connection refused"
 */

// ----------------------
// 실제 로그인 API 라우터
// ----------------------
router.post('/', (req, res) => {
  // 1. 프론트에서 id, pw가 오는지 확인 (구조분해)
  const { id, pw } = req.body;

  // 2. DB에서 해당 아이디를 조회
  const sql = 'SELECT PW FROM USERS WHERE ID = ?';
  db.query(sql, [id], (err, rows) => {
    if (err) {
      // DB 에러 발생 시 (ex. 접속불가, 쿼리오타 등)
      console.error('로그인 조회 실패:', err.message);
      return res.status(500).json({
        success: false,
        msg: 'DB 연결 또는 조회 오류',
        error: err.message
      });
    }
    if (rows.length === 0) {
      // 해당 아이디가 없을 때
      return res.json({
        success: false,
        msg: '존재하지 않는 아이디입니다.'
      });
    }

    // 3. 비밀번호를 비교
    // 실서비스에서는 해시 비교(bcrypt 등)를 해야 함 - 여긴 평문 비교
    const dbPw = rows[0].PW;
    if (dbPw === pw) {
      return res.json({
        success: true,
        msg: '로그인 성공!'
        // 필요하다면 사용자 정보, 토큰 등 추가
      });
    } else {
      return res.json({
        success: false,
        msg: '비밀번호가 일치하지 않습니다.'
      });
    }
  });
});

module.exports = router;