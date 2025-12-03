import AdminSidebar from "@/src/components/dashboard/admin/sidebar"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      
      <AdminSidebar />
            <main className="flex-1 p-4 ml-[16.666%] pt-20 min-h-screen 
            bg-gradient-to-b from-blue-50 via-white to-blue-50">
        
      {children}
      
      </main>
    </div>
  )
}
