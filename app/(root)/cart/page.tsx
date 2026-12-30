import { CartPageContent } from "@/components/pages/cart/cart-page-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Shopping Bag",
  description: "Review items in your D'aura bag and proceed to checkout.",
  path: "/cart",
});

export default function CartPage() {
  return <CartPageContent />;
}