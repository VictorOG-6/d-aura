import { redirectToPaystack } from "@/lib/paystack";
import type { Payment } from "@/types";

export function redirectToPaymentCheckout(payment: Payment) {
  const url =
    payment.authorization_url?.trim() ||
    payment.checkout_url?.trim() ||
    null;

  redirectToPaystack(url);
}