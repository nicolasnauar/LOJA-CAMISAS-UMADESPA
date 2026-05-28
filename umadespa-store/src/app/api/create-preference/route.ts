import { NextRequest, NextResponse } from "next/server";
import { getMercadoPago } from "@/lib/mercadopago";
import type { Order, OrderItem, CustomerData } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as {
      items: OrderItem[];
      customer: CustomerData;
      totalAmount: number;
    };

    const { items, customer, totalAmount } = body;

    if (!items?.length || !customer?.name || !customer?.email) {
      return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
    }

    const mp = getMercadoPago();
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL!;

    // Store order info in external_reference as JSON string
    const order: Order = {
      id: Date.now().toString(),
      customer,
      items,
      totalAmount,
      createdAt: new Date().toISOString(),
    };

    const preference = await mp.preference.create({
      body: {
        items: items.map((item) => ({
          id: `camisa-${item.size}`,
          title: `Camisa Congresso UMADESPA 2025 — Tamanho ${item.size}`,
          quantity: item.quantity,
          unit_price: item.unitPrice,
          currency_id: "BRL",
        })),
        payer: {
          name: customer.name,
          email: customer.email,
          phone: { number: customer.phone.replace(/\D/g, "") },
        },
        payment_methods: {
          excluded_payment_types: [],
          installments: 12,
        },
        back_urls: {
          success: `${baseUrl}/success`,
          failure: `${baseUrl}/failed`,
          pending: `${baseUrl}/pending`,
        },
        auto_return: "approved",
        external_reference: JSON.stringify(order),
        notification_url: `${baseUrl}/api/webhook`,
        statement_descriptor: "UMADESPA CONGRESSO",
      },
    });

    return NextResponse.json({
      preferenceId: preference.id,
      initPoint: preference.init_point,
    });
  } catch (error) {
    console.error("MP Error:", error);
    return NextResponse.json(
      { error: "Erro ao criar preferência de pagamento. Verifique as credenciais do Mercado Pago." },
      { status: 500 }
    );
  }
}
