// Dev-server proxy: forwards /api requests to the backend so the frontend can
// use relative URLs. Override the target with API_PROXY_TARGET (docker-compose
// sets it to the backend container).
module.exports = {
  '/api': {
    target: process.env.API_PROXY_TARGET || 'http://localhost:8080',
    secure: false,
    changeOrigin: true,
  },
};
