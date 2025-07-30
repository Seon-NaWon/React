const express = require('express');
const router = express.Router();
const axios = require('axios');

const GEMINI_API_KEY = 'AIzaSyDg4IY7QyUcNR4k_cU2fm-z9hyOsaa4tQo';

const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

async function callGemini(message) {
  return axios.post(GEMINI_URL, {
    contents: [
      {
        parts: [{ text: message }],
      },
    ],
  });
}

router.post('/', async (req, res) => {
  const { message } = req.body;
  console.log("📨 받은 메시지:", message);

  try {
    let response;

    try {
      response = await callGemini(message);
    } catch (err) {
      if (err.response?.status === 503) {
        console.log("⚠️ 모델 과부하. 2초 후 재시도...");
        await new Promise(resolve => setTimeout(resolve, 2000));
        response = await callGemini(message); // ✅ 실제 재시도
      } else {
        throw err; // 다른 에러는 다시 던지기
      }
    }

    const reply = response.data.candidates?.[0]?.content?.parts?.[0]?.text || '응답 없음';
    res.json({ reply });

  } catch (err) {
    console.error('❌ Gemini API 오류:', err.response?.data || err.message);
    res.status(500).json({ reply: 'Gemini API 호출 중 오류가 발생했습니다.' });
  }
});

module.exports = router;
