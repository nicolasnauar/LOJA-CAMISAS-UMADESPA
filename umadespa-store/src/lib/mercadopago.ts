import MercadoPago from "mercadopago";

let mpInstance: MercadoPago | null = null;

export function getMercadoPago(): MercadoPago {
  if (!mpInstance) {
    mpInstance = new MercadoPago(process.env.MERCADOPAGO_ACCESS_TOKEN!, {
      options: { timeout: 5000 },
    });
  }
  return mpInstance;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}
