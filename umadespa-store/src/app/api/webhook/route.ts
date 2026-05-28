import { NextRequest, NextResponse } from "next/server";
import { getMercadoPago } from "@/lib/mercadopago";
import { sendOrderConfirmationEmail, sendPendingEmail } from "@/lib/resend";
import type { Order, PaymentStatus } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type, data } = body;

    if (type !== "payment" || !data?.id) {
      return NextResponse.json({ received: true });
    }

    const mp = getMercadoPago();
    const payment = await mp.payment.get({ id: data.id });

    const status = payment.status as PaymentStatus;
    const externalRef = payment.external_reference;

    if (!externalRef) {
      return NextResponse.json({ received: true });
    }

    let order: Order;
    try {
      order = JSON.parse(externalRef);
    } catch {
      console.error("Failed to parse external_reference");
      return NextResponse.json({ received: true });
    }

    order.mercadoPagoId = String(data.id);
    order.paymentStatus = status;

    if (status === "approved") {
      await sendOrderConfirmationEmail(order);
    } else if (status === "pending" || status === "in_process") {
      await sendPendingEmail(order);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Webhook failed" }, { status: 500 });
  }
}

// MP sends GET to verify the endpoint
export async function GET() {
  return NextResponse.json({ status: "ok" });
}
