const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API 문서 제목',
      version: '1.0.0',
      description: 'API 설명',
    },
    servers: [
      { url: 'http://localhost:8090' }, // 실제 포트에 맞게 수정
    ],
  },
  apis: ['./routes/*.js'], // API 주석 달 파일 경로
};

const specs = swaggerJsdoc(options);
module.exports = specs;
