import Link from 'next/link';
import { AdminDashboardCards } from '@/components/admin/AdminDashboardCards';
import { requireRole } from '@/lib/auth/guards';
import { connectDB } from '@/lib/mongodb';
import { Order } from '@/models/Order';
import { Product } from '@/models/Product';
import { User } from '@/models/User';

export const metadata = {
  title: 'Admin Dashboard',
};

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  await requireRole('admin');

  await connectDB();

  const [ordersCount, productsCount, customersCount, revenueResult] = await Promise.all([
    Order.countDocuments(),
    Product.countDocuments(),
    User.countDocuments({ role: 'user' }),
    Order.aggregate([
      { $match: { status: { $ne: 'cancelled' } } },
      { $group: { _id: null, total: { $sum: '$total' } } },
    ]),
  ]);

  const totalRevenue = revenueResult[0]?.total || 0;

  const stats = {
    orders: ordersCount,
    products: productsCount,
    customers: customersCount,
    revenue: totalRevenue,
  };

  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-serif text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Real-time analytics and management controls connected to MongoDB.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-sm font-semibold text-primary">
            <Link href="/admin/products">Products</Link>
            <Link href="/admin/orders">Orders</Link>
            <Link href="/admin/users">Users</Link>
          </div>
        </div>
        <AdminDashboardCards stats={stats} />
      </div>
    </section>
  );
}

