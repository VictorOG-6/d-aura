import AdminRouteGuard from "@/components/shared/admin-route-guard";
import Sidebar from "@/components/shared/sidebar";
import CreateProductProvider from "@/contexts/product/create-product-context";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminRouteGuard>
      <CreateProductProvider>
        <div className="min-h-screen bg-[#f5f5f5]">
          <Sidebar />
          <main className="min-h-screen pl-64">{children}</main>
        </div>
      </CreateProductProvider>
    </AdminRouteGuard>
  );
}