"use client";

import CartItems from "@/components/shared/cart-items";
import { useCart } from "@/contexts/cart/cart-context";
import { formatToNaira } from "@/lib/utils";
import Link from "next/link";
import { useInitializePayment } from "@/hooks/payment/use-initialize-payment";
import { useCreateOrder } from "@/hooks/order/use-create-order";
import { toast } from "sonner";

export function CartPageContent() {
  const { items, totalPrice, totalItems } = useCart();
  const { mutate: createOrder, isPending: isCreating } = useCreateOrder();
  const { mutate: initializePayment, isPending: isPaying } =
    useInitializePayment();

  const isEmpty = items.length === 0;
  const busy = isCreating || isPaying;

  const handleCheckout = () => {
    if (isEmpty) return;

    createOrder(undefined, {
        onSuccess: (checkout) => {
          const url =
            checkout.payment.authorization_url ||
            checkout.payment.checkout_url;
          if (url) {
            window.location.href = url;
            return;
          }
          initializePayment(checkout.order.id, {
            onSuccess: (payment) => {
              const payUrl =
                payment.authorization_url || payment.checkout_url;
              if (payUrl) window.location.href = payUrl;
              else toast.error("Could not start checkout.");
            },
            onError: () => toast.error("Payment could not be initialized."),
          });
        },
        onError: () => toast.error("Could not create order."),
      },
    );
  };

  return (
    <main className="bg-daura-cream px-4 py-10 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1000px]">
        <h1 className="font-serif text-3xl text-daura-burgundy md:text-4xl">
          Your bag
        </h1>
        <p className="mt-2 text-sm text-daura-muted">
          {totalItems} {totalItems === 1 ? "item" : "items"}
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
          <div className="rounded-lg border border-daura-border bg-white p-5 md:p-8">
            <CartItems />
          </div>

          <aside className="h-fit rounded-lg border border-daura-border bg-white p-6">
            <h2 className="font-serif text-xl text-daura-charcoal">Summary</h2>
            <div className="mt-4 flex justify-between text-sm">
              <span className="text-daura-muted">Subtotal</span>
              <span className="font-medium text-daura-burgundy">
                {formatToNaira(totalPrice)}
              </span>
            </div>
            <p className="mt-2 text-xs text-daura-muted">
              Complimentary delivery on orders over ₦150,000.
            </p>
            <button
              type="button"
              disabled={isEmpty || busy}
              onClick={handleCheckout}
              className="mt-6 w-full bg-daura-burgundy py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {busy ? "Processing…" : "Checkout"}
            </button>
            <Link
              href="/shop"
              className="mt-4 block text-center text-sm text-daura-muted underline-offset-2 hover:text-daura-burgundy hover:underline"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}