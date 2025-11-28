import AdminSidebar from "@/src/components/dashboard/admin/sidebar"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-6 pl-64 bg-white">{children}</main>
    </div>
  )
}
