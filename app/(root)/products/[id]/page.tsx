import { ProductDetail } from "@/components/pages/product/product-detail";
import { createPageMetadata } from "@/lib/seo";
import { Suspense } from "react";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  return createPageMetadata({
    title: "Product",
    description:
      "View details, sizing, and styling for this D'aura piece.",
    path: `/products/${id}`,
  });
}

function ProductFallback() {
  return (
    <main className="bg-daura-cream px-4 py-10 md:px-8">
      <div className="mx-auto max-w-[1200px] animate-pulse">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="aspect-square bg-daura-border/50" />
          <div className="h-64 bg-daura-border/40" />
        </div>
      </div>
    </main>
  );
}

async function ProductDetailLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ProductDetail productId={id} />;
}

export default function ProductPage({ params }: PageProps) {
  return (
    <Suspense fallback={<ProductFallback />}>
      <ProductDetailLoader params={params} />
    </Suspense>
  );
}