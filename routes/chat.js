const express = require('express');
const router = express.Router();
const axios = require('axios');

const GEMINI_API_KEY = 'AIzaSyDg4IY7QyUcNR4k_cU2fm-z9hyOsaa4tQo';  // ← 너의 실제 API 키로 교체
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-pro:generateContent?key=${GEMINI_API_KEY}`;

// 🧠 대화 히스토리 (최신 대화만 유지)
let history = [];

router.post('/', async (req, res) => {
  const { message } = req.body;
  console.log("📨 받은 메시지:", message);

  // 🔼 사용자 메시지 저장
  history.push({ role: 'user', parts: [{ text: message }] });

  try {
    let response;

    try {
      response = await axios.post(GEMINI_URL, {
        contents: history,
      });
    } catch (err) {
      if (err.response?.status === 503) {
        console.log("⚠️ 모델 과부하. 2초 후 재시도...");
        await new Promise(resolve => setTimeout(resolve, 2000));
        response = await axios.post(GEMINI_URL, {
          contents: history,
        });
      } else {
        throw err;
      }
    }

    const reply = response.data.candidates?.[0]?.content?.parts?.[0]?.text || '응답 없음';

    // 🔽 모델 응답 저장
    history.push({ role: 'model', parts: [{ text: reply }] });

    // ✅ 최신 10개 메시지 쌍만 유지 (총 20개)
    if (history.length > 20) {
      history = history.slice(history.length - 20);
    }

    res.json({ reply });

  } catch (err) {
    console.error('❌ Gemini API 오류:', err.response?.data || err.message);
    res.status(500).json({ reply: 'Gemini API 호출 중 오류가 발생했습니다.' });
  }
});

module.exports = router;
