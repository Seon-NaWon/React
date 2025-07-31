const express = require('express');
const router = express.Router();
const axios = require('axios');

const GEMINI_API_KEY = 'AIzaSyDg4IY7QyUcNR4k_cU2fm-z9hyOsaa4tQo';  // ← 너의 실제 API 키로 교체
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-pro:generateContent?key=${GEMINI_API_KEY}`;

// 🧠 대화 히스토리 (최신 대화만 유지)
let history = [];

/**
 * @swagger
 * /api/chat:
 *   post:
 *     summary: Gemini 챗봇에 메시지 전송
 *     description: 사용자의 메시지를 받아 Google Gemini 인공지능 챗봇과 대화합니다.
 *     tags: [Chat]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - message
 *             properties:
 *               message:
 *                 type: string
 *                 description: 사용자의 입력 메시지
 *           example:
 *             message: "안녕, 오늘 날씨 어때?"
 *     responses:
 *       200:
 *         description: 챗봇 응답 반환
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 reply:
 *                   type: string
 *                   example: "안녕하세요! 오늘은 맑고 따뜻한 날씨입니다."
 *       500:
 *         description: Gemini API 호출 오류
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 reply:
 *                   type: string
 *                   example: "Gemini API 호출 중 오류가 발생했습니다."
 */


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
