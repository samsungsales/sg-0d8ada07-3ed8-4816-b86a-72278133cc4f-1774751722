import { SEO } from "@/components/SEO";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { CouponsList } from "@/components/coupons/CouponsList";
import { CouponCreateModal } from "@/components/coupons/CouponCreateModal";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function CouponsPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  return (
    <>
      <SEO 
        title="Coupons - Dhanvi Silks Admin"
        description="Manage discount coupons and promotional codes"
      />
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Coupons</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Create and manage discount codes</p>
            </div>
            <Button 
              onClick={() => setIsCreateOpen(true)}
              className="bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700"
            >
              <Plus className="h-5 w-5 mr-2" />
              Create Coupon
            </Button>
          </div>

          <CouponsList />
          <CouponCreateModal 
            isOpen={isCreateOpen} 
            onClose={() => setIsCreateOpen(false)} 
          />
        </div>
      </DashboardLayout>
    </>
  );
}