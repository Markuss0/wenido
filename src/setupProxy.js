const proxy = require('http-proxy-middleware');

module.exports = function (app) {
  app.use(
    ['/api', '/media'],
    proxy({
      target: process.env.API_PROXY_TARGET || 'http://localhost:5000',
      changeOrigin: true,
    })
  );
};
