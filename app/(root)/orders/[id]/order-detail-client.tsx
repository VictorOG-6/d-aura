"use client";

import { OrderStatusBadge } from "@/components/admin/order-status-badge";
import { useCancelOrder } from "@/hooks/order/use-cancel-order";
import { useFetchOrder } from "@/hooks/order/use-fetch-all-order";
import { useInitializePayment } from "@/hooks/payment/use-initialize-payment";
import processError from "@/lib/error";
import { resolveMediaUrl } from "@/lib/media-url";
import { redirectToPaymentCheckout } from "@/lib/payment-checkout";
import { formatToNaira } from "@/lib/utils";
import { AxiosError } from "axios";
import { format } from "date-fns";
import { ArrowLeft, CreditCard, Loader2, Package, XCircle } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function OrderDetailClient({ id }: { id: string }) {
  const { data: order, isLoading, isError } = useFetchOrder(id);
  const { mutate: cancelOrder, isPending: isCancellingOrder } =
    useCancelOrder();
  const { mutate: initializePayment, isPending: isInitializingPayment } =
    useInitializePayment();

  const canCancelOrder =
    order?.status === "pending" ||
    order?.status === "processing" ||
    order?.status === "failed";
  const canPay = canCancelOrder;

  const handleCancelOrder = () => {
    if (!order) return;

    cancelOrder(
      { orderId: order.id },
      {
        onSuccess: () => {
          toast.success("Order cancelled successfully");
        },
        onError: () => {
          toast.error("Unable to cancel order");
        },
      },
    );
  };

  const handlePayment = () => {
    if (!order) return;

    initializePayment(order.id, {
      onSuccess: (payment) => {
        try {
          redirectToPaymentCheckout(payment);
        } catch {
          toast.error(
            "Payment was initialized, but Afripay checkout could not be opened.",
          );
        }
      },
      onError: (error) => {
        if (error instanceof AxiosError) {
          processError(error);
          return;
        }

        toast.error("Unable to start payment. Please try again.");
      },
    });
  };

  if (isLoading) {
    return (
      <main className="bg-daura-cream px-4 py-10 md:px-8 md:py-14">
        <section className="mx-auto max-w-5xl">
          <div className="animate-pulse rounded-2xl border border-daura-border bg-white p-8">
            <div className="mb-6 h-8 w-48 rounded bg-daura-border" />
            <div className="space-y-4">
              <div className="h-24 rounded-xl bg-daura-border/60" />
              <div className="h-24 rounded-xl bg-daura-border/60" />
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (isError || !order) {
    return (
      <main className="bg-daura-cream px-4 py-20 text-center md:px-8">
        <h1 className="font-serif text-2xl text-daura-burgundy md:text-3xl">
          Order not found
        </h1>
        <p className="mt-3 text-daura-muted">
          We could not find the order you are looking for.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex items-center gap-2 font-medium text-daura-burgundy"
        >
          <ArrowLeft size={18} />
          Back to shop
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-daura-cream px-4 py-10 md:px-8 md:py-14">
      <section className="mx-auto max-w-5xl">
        <Link
          href="/profile"
          className="mb-8 inline-flex items-center gap-2 text-sm text-daura-muted transition-colors hover:text-daura-burgundy"
        >
          <ArrowLeft size={18} />
          Back to your studio
        </Link>

        <div className="rounded-2xl border border-daura-border bg-white p-6 md:p-10">
          <div className="flex flex-col gap-5 border-b border-daura-border pb-6 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-xs tracking-[0.15em] text-daura-muted uppercase">
                Order details
              </p>
              <h1 className="mt-2 font-serif text-2xl text-daura-burgundy md:text-3xl">
                #{order.id}
              </h1>
              <p className="mt-2 text-sm text-daura-muted">
                Placed {format(new Date(order.created_at), "PPP 'at' p")}
              </p>
            </div>

            <div className="flex flex-col gap-3 md:items-end">
              <OrderStatusBadge status={order.status} />
              <div className="flex flex-wrap gap-2">
                {canPay && (
                  <button
                    type="button"
                    disabled={isInitializingPayment || isCancellingOrder}
                    onClick={handlePayment}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-daura-burgundy px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
                  >
                    {isInitializingPayment ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <CreditCard size={16} />
                    )}
                    Pay with Afripay
                  </button>
                )}
                {canCancelOrder && (
                  <button
                    type="button"
                    disabled={isCancellingOrder || isInitializingPayment}
                    onClick={handleCancelOrder}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100 disabled:opacity-60"
                  >
                    {isCancellingOrder ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <XCircle size={16} />
                    )}
                    Cancel order
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 border-b border-daura-border py-6 text-daura-charcoal md:grid-cols-3">
            <div>
              <p className="text-xs tracking-wide text-daura-muted uppercase">
                Customer
              </p>
              <p className="mt-2 font-semibold">{order.user?.name}</p>
              <p className="text-sm text-daura-muted">{order.user?.email}</p>
            </div>
            <div>
              <p className="text-xs tracking-wide text-daura-muted uppercase">
                Products
              </p>
              <p className="mt-2 font-semibold">{order.total_products}</p>
            </div>
            <div>
              <p className="text-xs tracking-wide text-daura-muted uppercase">
                Total
              </p>
              <p className="mt-2 font-semibold text-daura-burgundy">
                {formatToNaira(order.total_price)}
              </p>
            </div>
          </div>

          <div className="py-6">
            <h2 className="mb-5 font-serif text-xl text-daura-burgundy">
              Items
            </h2>
            {order.order_items?.length ? (
              <div className="space-y-4">
                {order.order_items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 rounded-xl border border-daura-border/80 p-4 sm:flex-row sm:items-center"
                  >
                    {resolveMediaUrl(item.product?.image_url) ? (
                      <img
                        src={resolveMediaUrl(item.product?.image_url)}
                        alt={item.product?.name ?? "Product"}
                        className="h-24 w-24 rounded-md object-cover"
                      />
                    ) : (
                      <div className="flex h-24 w-24 items-center justify-center rounded-md bg-daura-cream text-daura-burgundy">
                        <Package size={28} />
                      </div>
                    )}

                    <div className="flex-1">
                      <Link
                        href={`/products/${item.product_id}`}
                        className="font-semibold text-daura-charcoal hover:text-daura-burgundy hover:underline"
                      >
                        {item.product?.name ?? "Product"}
                      </Link>
                      <p className="mt-1 text-sm text-daura-muted">
                        Qty: {item.quantity} x{" "}
                        {formatToNaira(item.price_at_purchase)}
                      </p>
                    </div>

                    <p className="font-semibold text-daura-burgundy">
                      {formatToNaira(item.quantity * item.price_at_purchase)}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl bg-daura-cream p-8 text-center text-daura-muted">
                No items found for this order.
              </div>
            )}
          </div>

          <div className="border-t border-daura-border pt-6">
            <div className="ml-auto max-w-sm space-y-3 text-daura-muted">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>{formatToNaira(order.total_price)}</span>
              </div>
              <div className="flex items-center justify-between text-lg font-semibold text-daura-burgundy">
                <span>Total</span>
                <span>{formatToNaira(order.total_price)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}