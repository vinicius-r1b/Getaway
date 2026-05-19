# Gateway central em NestJS

Resumo em português:

- **O que é um API Gateway:** é um componente que fica entre clientes e múltiplos microsserviços, recebendo todas as requisições externas. O Gateway executa autenticação/autorização, validação, limitação de tráfego (rate-limiting), logging, transformação de payloads e roteamento para os serviços internos.

- **Como é realizado no NestJS:** NestJS facilita a construção do Gateway por ser modular e oferecer suporte nativo a microservices (TCP, gRPC, Redis, NATS, etc.) e por rodar sobre Express/Fastify permitindo uso de middlewares (p.ex. `http-proxy-middleware`) para proxy HTTP. Uma implementação típica usa:
  - `ClientsModule` e `ClientProxy` para comunicar-se com microsserviços por transports (TCP/gRPC).
  - Middlewares/Guards/Interceptors para autenticação, validação e regras de tráfego.
  - Proxy HTTP para encaminhar chamadas REST para serviços que expõem HTTP.

- **Segurança / Isolamento:** os microsserviços internos ficam em redes privadas (ou portas locais) e só são acessíveis pelo Gateway. Assim, não ficam expostos diretamente à internet.

Projeto pronto para GitHub

O diretório `gateway/` contém um exemplo mínimo de Gateway em NestJS que:
- Encaminha requisições HTTP para um serviço HTTP (proxy em `/service-a` → `http://localhost:3001`).
- Encaminha chamadas para um microservice TCP (`/service-b` → client TCP em `127.0.0.1:4000`).

Como executar (desenvolvimento):

1. Entre na pasta do Gateway:

```bash
cd gateway
```

2. Instale dependências:

```bash
npm install
```

3. Inicie em modo dev:

```bash
npm run start:dev
```

O Gateway ficará escutando (por padrão) na porta 3000. Ajuste os alvos (`http://localhost:3001` e `127.0.0.1:4000`) conforme seus microsserviços.

Comandos Git para criar repositório e subir para o GitHub

Opção A — usando GH CLI (recomendado quando estiver instalado):

```bash
cd /c/Users/Unicesumar/Documents/Getaway
git init
git add .
git commit -m "feat: add NestJS API Gateway scaffold"
gh repo create my-nest-gateway --public --source=. --remote=origin --push
```

Opção B — sem GH CLI (crie o repositório no GitHub via web e depois):

```bash
cd /c/Users/Unicesumar/Documents/Getaway
git init
git add .
git commit -m "feat: add NestJS API Gateway scaffold"
git remote add origin https://github.com/<seu-usuario>/<seu-repo>.git
git branch -M main
git push -u origin main
```

Observações finais:
- Mantenha os microsserviços em redes privadas (Docker network, VPC, sub-redes privadas) e exponha apenas o Gateway.
- Em produção, complemente com TLS, WAF, autenticação robusta (OAuth2 / JWT + introspecção), circuit breakers e observabilidade (metrics/tracing/logs).
