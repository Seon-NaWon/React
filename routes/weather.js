const express = require('express');
const axios = require('axios');
const router = express.Router();

const KAKAO_REST_API_KEY = 'af0270fabe19496951d5c38c7f701ee4'; // 카카오 REST 키 (문자열, 내 키로 변경)
const KMA_SERVICE_KEY = '7M7Jjlie8MtE6NDjvNnW6vjJM2r5gG0wmcohmKoy6P6O2dy55W2lXZZuUL3m9or1GUWXK8e35t2jLHBiwea6/w=='; // 기상청 디코딩(원본) 키 (문자열, 내 키로 변경)


/**
 * @swagger
 * /api/weather:
 *   post:
 *     summary: 도로명 주소로 오늘의 기상정보 조회
 *     description: |
 *       도로명 주소를 받아 실시간 현재 기온, 최고/최저 기온(℃) 등을 반환합니다.
 *       카카오 지오코딩 + 기상청 예보 API 활용.
 *     tags:
 *       - Weather
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - address
 *             properties:
 *               address:
 *                 type: string
 *                 description: "조회할 도로명 주소 (예: '서울특별시 강남구 테헤란로 212')"
 *           example:
 *             address: "서울특별시 강남구 테헤란로 212"
 *     responses:
 *       200:
 *         description: |
 *           날씨 정보 반환. 
 *           단, 실제 기온 데이터가 없으면 각 항목이 null로 반환될 수 있습니다.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 temp:
 *                   type: string
 *                   nullable: true
 *                   description: "현재 기온(℃)"
 *                   example: "27"
 *                 tmx:
 *                   type: string
 *                   nullable: true
 *                   description: "오늘 최고기온(℃)"
 *                   example: "31"
 *                 tmn:
 *                   type: string
 *                   nullable: true
 *                   description: "오늘 최저기온(℃)"
 *                   example: "21"
 *                 address:
 *                   type: string
 *                   description: "요청한 도로명 주소"
 *                   example: "서울특별시 강남구 테헤란로 212"
 *                 baseDate:
 *                   type: string
 *                   description: "기상청 기준 날짜(YYYYMMDD)"
 *                   example: "20240731"
 *                 baseTime:
 *                   type: string
 *                   description: "기상청 기준 시간(HHmm)"
 *                   example: "1100"
 *       500:
 *         description: 서버/외부API 오류(주소변환 실패, 기상청 data 없음 등)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "주소 변환 실패"
 */



/**
 * 1. 위경도 → 기상청 격자(nx, ny) 변환 함수
 * (LCC DFS 공식 사용 / 기상청 문서 참고)
 */
function latLonToGrid(lat, lon) {
  var RE = 6371.00877, GRID = 5.0, SLAT1 = 30.0, SLAT2 = 60.0, OLON = 126.0, OLAT = 38.0, XO = 43, YO = 136;
  var DEGRAD = Math.PI / 180.0;
  var re = RE / GRID;
  var slat1 = SLAT1 * DEGRAD, slat2 = SLAT2 * DEGRAD, olon = OLON * DEGRAD, olat = OLAT * DEGRAD;
  var sn = Math.tan(Math.PI * 0.25 + slat2 * 0.5) / Math.tan(Math.PI * 0.25 + slat1 * 0.5);
  sn = Math.log(Math.cos(slat1) / Math.cos(slat2)) / Math.log(sn);
  var sf = Math.pow(Math.tan(Math.PI * 0.25 + slat1 * 0.5), sn) * Math.cos(slat1) / sn;
  var ro = re * sf / Math.pow(Math.tan(Math.PI * 0.25 + olat * 0.5), sn);
  var ra = re * sf / Math.pow(Math.tan(Math.PI * 0.25 + (lat) * DEGRAD * 0.5), sn);
  var theta = lon * DEGRAD - olon;
  if (theta > Math.PI) theta -= 2.0 * Math.PI;
  if (theta < -Math.PI) theta += 2.0 * Math.PI;
  theta *= sn;
  var nx = Math.floor(ra * Math.sin(theta) + XO + 0.5);
  var ny = Math.floor(ro - ra * Math.cos(theta) + YO + 0.5);
  return { nx, ny };
}

/**
 * 2. 도로명 주소 → 위경도 변환 (카카오 로컬 REST API)
 */
async function geocodeAddress(address) {
  const resp = await axios.get('https://dapi.kakao.com/v2/local/search/address.json', {
    headers: { Authorization: `KakaoAK ${KAKAO_REST_API_KEY}` },
    params: { query: address }
  });
  if (resp.data.documents && resp.data.documents.length > 0) {
    const { y: lat, x: lon } = resp.data.documents[0];
    return { lat: parseFloat(lat), lon: parseFloat(lon) };
  } else {
    throw new Error('주소 변환 실패');
  }
}

/**
 * 3. 기상청 단기예보 "3시간 단위 base_time"으로 자동 처리 함수
 *  
 * - 단기예보(base_time)는 [0200, 0500, 0800, 1100, 1400, 1700, 2000, 2300]만 가능
 * - 입력 시각에 맞춰 가장 가까운 과거 3시간대로 맞춰줌
 * - 자정 전/후, 새벽 등에 데이터 없는 문제 방지
 */
function getForecastBaseTime() {
  const now = new Date();
  let baseDate = now.toISOString().slice(0,10).replace(/-/g, '');
  // 실시간 예보 제공 시간 (단기예보 기본값)
  const forecastTimes = [2, 5, 8, 11, 14, 17, 20, 23];
  let hour = now.getHours();
  let min = now.getMinutes();

  // 현재 시각보다 작거나 같은 가장 가까운 forecastTimes값 찾음
  let baseHour = forecastTimes.slice().reverse().find(t => hour >= t) || 23;
  // 아주 이른 시간(2시 45분 전 등)이면 전날 23시로 변경
  if (hour < forecastTimes[0] || (hour === forecastTimes[0] && min < 45)) {
    const yest = new Date(now.getTime() - 24*60*60*1000);
    baseDate = yest.toISOString().slice(0,10).replace(/-/g, '');
    baseHour = 23;
  }
  const baseTime = (baseHour < 10 ? '0' : '') + baseHour + '00';
  return { baseDate, baseTime };
}

/**
 * 4. /api/weather : 날씨 조회 라우트
 * - 주소 → 위경도 → 격자(nx,ny) → 기상청 단기예보(3시간 base_time) API 호출
 * - 현재 기온, 최고/최저 기온 반환
 */
router.post('/', async (req, res) => {
  const { address } = req.body;
  try {
    // 1. 도로명 주소 → 위경도 변환
    const { lat, lon } = await geocodeAddress(address);
    // 2. 위경도 → 기상청 격자 좌표 변환
    const { nx, ny } = latLonToGrid(lat, lon);
    // 3. base_date, base_time 3시간 단위로 맞추기
    const { baseDate, baseTime } = getForecastBaseTime();
    // 4. 기상청 동네예보(단기예보, getVilageFcst) API 호출
    const url = 'http://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getVilageFcst';
    const resp = await axios.get(url, {
      params: {
        serviceKey: KMA_SERVICE_KEY,   // 반드시 "디코딩" 키 사용
        pageNo: 1,
        numOfRows: 1000,
        dataType: 'JSON',
        base_date: baseDate,
        base_time: baseTime,
        nx, ny,
      }
    });

    // 기상청 응답 전체를 터미널에 출력 (문제시 확인용)
    console.log('기상청 응답:', JSON.stringify(resp.data, null, 2));

    // 응답 데이터 구조 안전하게 파싱 (items 없으면 에러 반환)
    const items = resp.data?.response?.body?.items?.item;
    if (!items) {
      return res.status(500).json({
        error: '기상청 API 응답에 데이터(items)가 없습니다. (서비스 장애/쿼터초과/파라미터 오류 포함 가능)',
        debug: resp.data, // 개발 시에만, 운영시 삭제 권장
      });
    }

    const today = baseDate;
    // TMP: 1시간 단위 기온, TMX: 최고, TMN: 최저
    const currentTmpObj = items.find(it => it.fcstDate === today && it.category === 'TMP');
    const tmxObj = items.find(it => it.fcstDate === today && it.category === 'TMX');
    const tmnObj = items.find(it => it.fcstDate === today && it.category === 'TMN');

    res.json({
      temp: currentTmpObj ? currentTmpObj.fcstValue : null,
      tmx: tmxObj ? tmxObj.fcstValue : null,
      tmn: tmnObj ? tmnObj.fcstValue : null,
      address,
      baseDate, baseTime,
      // 필요시 nx, ny, lat, lon, 기타 정보 반환
    });
  } catch (e) {
    // 예외 상황 전부 로깅 및 에러 메시지 반환
    console.error(e);
    res.status(500).json({ error: String(e.message || e) });
  }
});

module.exports = router;
