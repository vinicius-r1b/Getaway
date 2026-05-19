import { INestApplication } from '@nestjs/common';
import { createProxyMiddleware } from 'http-proxy-middleware';

export function setupProxy(app: INestApplication) {
  // Proxy requests starting with /service-a to an internal HTTP service
  app.use(
    '/service-a',
    createProxyMiddleware({
      target: 'http://localhost:3001',
      changeOrigin: true,
      pathRewrite: { '^/service-a': '' },
      ws: false,
    }),
  );
}
