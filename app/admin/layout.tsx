export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <aside className="w-64 bg-[#1f1f1f] text-white p-6 space-y-6">
        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>

        <nav className="space-y-4">
          <a href="/admin/dashboard" className="block hover:text-red-400">
            Dashboard
          </a>
          <a href="/admin/products" className="block hover:text-red-400">
            Products
          </a>
          <a href="/admin/users" className="block hover:text-red-400">
            Users
          </a>
          <a href="/admin/orders" className="block hover:text-red-400">
            Orders
          </a>
          <a href="/api/admin/logout" className="block text-red-500">
            Logout
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-100">{children}</main>
    </div>
  );
}
