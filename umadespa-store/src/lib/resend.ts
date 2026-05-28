import { Resend } from "resend";
import type { Order } from "@/types";

const resend = new Resend(process.env.RESEND_API_KEY);

function formatCurrency(v: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v);
}

function baseHtml(content: string) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>
  body{margin:0;padding:0;background:#091a0e;font-family:'Segoe UI',Arial,sans-serif;color:#f5f0e8}
  .wrap{max-width:560px;margin:0 auto;background:#0d2916}
  .header{background:#0d2916;padding:32px 32px 0;text-align:center}
  .header img{height:48px}
  .hero{background:linear-gradient(135deg,#1a4a22,#0d2916);padding:32px;text-align:center}
  .hero h1{font-size:28px;font-weight:700;margin:0 0 8px;color:#fff;text-transform:uppercase;letter-spacing:2px}
  .hero p{color:rgba(245,240,232,0.65);font-size:15px;margin:0}
  .accent{color:#e05c00}
  .body{padding:32px}
  .card{background:#1a4a22;border-radius:4px;padding:20px;margin-bottom:16px}
  .card h2{font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#e05c00;margin:0 0 12px}
  .row{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.07);font-size:14px}
  .row:last-child{border-bottom:none}
  .row span{color:rgba(245,240,232,0.6)}
  .row strong{color:#f5f0e8}
  .total-row{display:flex;justify-content:space-between;padding:16px;background:#e05c00;border-radius:4px;margin-top:16px}
  .total-row span{font-size:13px;color:rgba(255,255,255,0.8);text-transform:uppercase;letter-spacing:1px}
  .total-row strong{font-size:22px;font-weight:700;color:#fff}
  .footer{background:#091a0e;padding:24px 32px;text-align:center}
  .footer p{font-size:12px;color:rgba(245,240,232,0.35);margin:4px 0}
  .badge{display:inline-block;padding:6px 16px;border-radius:50px;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;margin-bottom:16px}
  .badge-green{background:rgba(34,197,94,0.15);border:1px solid rgba(34,197,94,0.4);color:#4ade80}
  .badge-yellow{background:rgba(234,179,8,0.15);border:1px solid rgba(234,179,8,0.4);color:#fbbf24}
  .verse{font-style:italic;color:rgba(245,240,232,0.5);font-size:13px;margin-top:8px}
</style>
</head>
<body><div class="wrap">${content}</div></body>
</html>`;
}

export async function sendOrderConfirmationEmail(order: Order) {
  const itemsHtml = order.items.map(item => `
    <div class="row">
      <span>Tamanho ${item.size} × ${item.quantity}</span>
      <strong>${formatCurrency(item.total)}</strong>
    </div>`).join('');

  const html = baseHtml(`
    <div class="header">
      <img src="https://i.imgur.com/placeholder-logo.png" alt="UMADESPA" />
    </div>
    <div class="hero">
      <div class="badge badge-green">✓ Pedido Confirmado</div>
      <h1>Pedido <span class="accent">Aprovado!</span></h1>
      <p>Obrigado, ${order.customer.name}! Seu pedido foi aprovado.</p>
      <p class="verse">Efésios 4:3 — Unidos pelo Espírito Santo</p>
    </div>
    <div class="body">
      <div class="card">
        <h2>Seus dados</h2>
        <div class="row"><span>Nome</span><strong>${order.customer.name}</strong></div>
        <div class="row"><span>WhatsApp</span><strong>${order.customer.phone}</strong></div>
        <div class="row"><span>Campo</span><strong>${order.customer.campo || '—'}</strong></div>
        <div class="row"><span>Supervisão</span><strong>${order.customer.supervisao || '—'}</strong></div>
        <div class="row"><span>Cargo</span><strong>${order.customer.cargo || '—'}</strong></div>
      </div>
      <div class="card">
        <h2>Itens do pedido</h2>
        ${itemsHtml}
      </div>
      <div class="total-row">
        <span>Total pago</span>
        <strong>${formatCurrency(order.totalAmount)}</strong>
      </div>
      <p style="font-size:13px;color:rgba(245,240,232,0.5);margin-top:20px;text-align:center">
        Entraremos em contato em breve para combinar a entrega. Glória a Deus! 🙏
      </p>
    </div>
    <div class="footer">
      <p><strong style="color:#e05c00">UMADESPA</strong> — União das Mocidades Assembleianas do Pará</p>
      <p>Congresso 2025</p>
    </div>`);

  return resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: order.customer.email,
    subject: "✅ Pedido aprovado — Camisa Congresso UMADESPA 2025",
    html,
  });
}

export async function sendPendingEmail(order: Order) {
  const html = baseHtml(`
    <div class="hero" style="padding-top:32px">
      <div class="badge badge-yellow">⏳ Pagamento Pendente</div>
      <h1>Pedido <span class="accent">Recebido</span></h1>
      <p>Olá, ${order.customer.name}! Seu pedido foi recebido e aguarda confirmação do pagamento.</p>
    </div>
    <div class="body">
      <div class="card">
        <h2>Resumo</h2>
        ${order.items.map(i=>`<div class="row"><span>Tam. ${i.size} × ${i.quantity}</span><strong>${formatCurrency(i.total)}</strong></div>`).join('')}
      </div>
      <div class="total-row">
        <span>Total</span>
        <strong>${formatCurrency(order.totalAmount)}</strong>
      </div>
      <p style="font-size:13px;color:rgba(245,240,232,0.5);margin-top:20px;text-align:center">
        Assim que o pagamento for confirmado, você receberá outro e-mail. 🙏
      </p>
    </div>
    <div class="footer">
      <p><strong style="color:#e05c00">UMADESPA</strong> — Congresso 2025</p>
    </div>`);

  return resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: order.customer.email,
    subject: "⏳ Pagamento pendente — Camisa Congresso UMADESPA 2025",
    html,
  });
}
