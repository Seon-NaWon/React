const express = require('express');
const router = express.Router();

// 로그인 라우터 (테스트용)
router.post('/', (req, res) => {
  console.log('로그인 라우터 호출됨!');
  res.json({ msg: "login router ok" });
});

module.exports = router;
