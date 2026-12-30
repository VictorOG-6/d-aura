import PaymentCallback from "@/components/payment/payment-callback";
import { createPageMetadata } from "@/lib/seo";
import { Suspense } from "react";

export const metadata = createPageMetadata({
  title: "Payment",
  description: "Payment confirmation for your D'aura order.",
  path: "/payment/callback",
});

type CallbackSearchParams = Promise<{
  status?: string | string[];
  reference?: string | string[];
  trx?: string | string[];
  trxref?: string | string[];
}>;

const firstValue = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

async function PaymentCallbackLoader({
  searchParams,
}: {
  searchParams: CallbackSearchParams;
}) {
  const params = await searchParams;
  const callbackStatus = firstValue(params.status) ?? null;
  const reference =
    firstValue(params.reference) ?? firstValue(params.trxref) ?? null;
  const transactionId = firstValue(params.trx) ?? null;

  return (
    <PaymentCallback
      reference={reference}
      callbackStatus={callbackStatus}
      transactionId={transactionId}
    />
  );
}

function CallbackFallback() {
  return (
    <main className="bg-daura-cream px-4 py-16 md:px-8">
      <div className="mx-auto max-w-lg animate-pulse rounded-2xl border border-daura-border bg-white p-8">
        <div className="h-6 w-48 rounded bg-daura-border" />
      </div>
    </main>
  );
}

export default function PaymentCallbackPage({
  searchParams,
}: {
  searchParams: CallbackSearchParams;
}) {
  return (
    <main className="bg-daura-cream px-4 py-10 md:px-8 md:py-16">
      <section className="mx-auto max-w-3xl">
        <Suspense fallback={<CallbackFallback />}>
          <PaymentCallbackLoader searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}