import OrderDetailClient from "@/app/(root)/orders/[id]/order-detail-client";
import { createPageMetadata } from "@/lib/seo";
import { Suspense } from "react";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  return createPageMetadata({
    title: "Order",
    description: "View your D'aura order status, items, and payment options.",
    path: `/orders/${id}`,
  });
}

function OrderFallback() {
  return (
    <main className="bg-daura-cream px-4 py-10 md:px-8">
      <div className="mx-auto max-w-5xl animate-pulse rounded-2xl border border-daura-border bg-white p-8">
        <div className="h-8 w-40 rounded bg-daura-border" />
      </div>
    </main>
  );
}

async function OrderDetailLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <OrderDetailClient id={id} />;
}

export default function OrderDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<OrderFallback />}>
      <OrderDetailLoader params={params} />
    </Suspense>
  );
}