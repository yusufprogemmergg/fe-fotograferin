import UserTopbar from "@/src/components/dashboard/user/topbar"
import UserFooter from "@/src/components/dashboard/user/footer"

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <UserTopbar />
      <main className="flex-1 pt-16 bg-gray-500">{children}</main>
      <UserFooter />
    </div>
  )
}

