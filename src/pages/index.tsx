import { SEO } from "@/components/SEO";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { RecentOrders } from "@/components/dashboard/RecentOrders";
import { SalesChart } from "@/components/dashboard/SalesChart";

export default function Home() {
  return (
    <>
      <SEO 
        title="Dashboard - Dhanvi Silks Admin"
        description="E-commerce dashboard for managing Dhanvi Silks store"
      />
      <DashboardLayout>
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Welcome to Dhanvi Silks Admin Panel</p>
          </div>
          
          <DashboardStats />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <SalesChart />
            <RecentOrders />
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}