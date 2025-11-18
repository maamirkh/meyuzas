export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-40">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Total Products */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-700">Total Products</h2>
          <p className="text-4xl font-bold text-red-600 mt-3">34</p>
        </div>

        {/* Orders */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-700">Orders</h2>
          <p className="text-4xl font-bold text-red-600 mt-3">120</p>
        </div>

        {/* Users */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-700">Users</h2>
          <p className="text-4xl font-bold text-red-600 mt-3">87</p>
        </div>

      </div>
    </div>
  );
}
