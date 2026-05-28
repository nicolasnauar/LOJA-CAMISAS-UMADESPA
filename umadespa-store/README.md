# 🔥 UMADESPA Store — Camisa Congresso 2025

E-commerce completo para venda das camisas do Congresso UMADESPA 2025.

## Stack
- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS 4**
- **Mercado Pago** (Pix, Cartão de Crédito e Débito)
- **Resend** (e-mails automáticos)
- **Zustand** (estado global do carrinho)
- Deploy na **Vercel**

## Rotas
| Rota | Descrição |
|------|-----------|
| `/` | Página inicial com hero, formulário e checkout |
| `/success` | Pagamento aprovado |
| `/pending` | Pagamento pendente |
| `/failed` | Pagamento não aprovado |
| `/api/create-preference` | API cria preferência MP |
| `/api/webhook` | Recebe notificações do MP e envia e-mails |

---

## 🚀 Como publicar na Vercel

### 1. Variáveis de ambiente

No painel da Vercel, adicione em **Settings → Environment Variables**:

```
MERCADOPAGO_ACCESS_TOKEN=APP_USR-xxxx
NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY=APP_USR-xxxx
RESEND_API_KEY=re_xxxx
RESEND_FROM_EMAIL=noreply@seudominio.com.br
NEXT_PUBLIC_BASE_URL=https://seusite.vercel.app
```

### 2. Credenciais do Mercado Pago

1. Acesse https://www.mercadopago.com.br/developers/panel
2. Crie ou selecione um app
3. Copie o **Access Token** (produção) e a **Public Key**
4. Cole nas variáveis de ambiente acima

> ⚠️ Para testes, use as credenciais de **Sandbox** (TEST-xxx)

### 3. Credenciais do Resend

1. Acesse https://resend.com e crie uma conta
2. Verifique seu domínio em **Domains**
3. Gere uma API Key em **API Keys**
4. Cole em `RESEND_API_KEY`
5. Configure `RESEND_FROM_EMAIL` com um e-mail do seu domínio verificado

### 4. Webhook do Mercado Pago

Após o deploy, configure o webhook no MP:
1. Vá em **Seu app → Webhooks**
2. URL: `https://seusite.vercel.app/api/webhook`
3. Evento: `payment`

### 5. Deploy

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Ou conecte o repositório diretamente no painel da Vercel.

---

## 💻 Desenvolvimento local

```bash
# Instalar dependências
npm install

# Configurar variáveis
cp .env.example .env.local
# Edite .env.local com suas credenciais

# Rodar
npm run dev
```

Acesse http://localhost:3000

---

## 📁 Estrutura

```
src/
├── app/
│   ├── layout.tsx          # Layout global + fontes
│   ├── globals.css         # CSS global + tokens
│   ├── page.tsx            # Página inicial
│   ├── success/page.tsx    # Pagamento aprovado
│   ├── pending/page.tsx    # Pagamento pendente
│   ├── failed/page.tsx     # Pagamento falhou
│   └── api/
│       ├── create-preference/route.ts  # Cria preferência MP
│       └── webhook/route.ts            # Webhooks MP + e-mails
├── components/
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── OrderForm.tsx       # Seleção de tamanho + dados
│   ├── CheckoutSection.tsx # Resumo + botão pagar
│   └── Footer.tsx
├── lib/
│   ├── mercadopago.ts      # SDK MP
│   ├── resend.ts           # Templates de e-mail
│   └── store.ts            # Zustand (carrinho)
├── types/
│   └── index.ts            # TypeScript types
└── public/images/
    ├── camisa.jpg
    ├── banner.jpg
    └── logo.png
```

---

## 📧 E-mails automáticos

| Evento | E-mail enviado |
|--------|----------------|
| Pagamento aprovado | Confirmação com detalhes do pedido |
| Pagamento pendente | Aviso de aguardo de confirmação |

---

Feito com ❤️ para o Congresso UMADESPA 2025 — Unidos pelo Espírito Santo 🔥
