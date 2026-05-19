# Gateway (NestJS) — módulo interno

Exemplo de estrutura mínima seguindo convenções NestJS. O projeto coloca toda a lógica do Gateway dentro de um módulo (`GatewayModule`) e segue a separação de responsabilidades: `AppModule` agrega módulos, `GatewayModule` registra `ClientsModule` e controllers.

Instalação e execução:

```bash
cd gateway
npm install
npm run start:dev
```

Arquivos relevantes:
- `src/main.ts` — bootstrap da aplicação
- `src/app.module.ts` — módulo raiz
- `src/gateway/gateway.module.ts` — módulo do gateway
- `src/gateway.controller.ts` — endpoints do gateway
- `src/proxy.middleware.ts` — middleware de proxy HTTP
