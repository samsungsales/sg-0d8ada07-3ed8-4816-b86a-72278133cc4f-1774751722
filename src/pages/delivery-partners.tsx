import { SEO } from "@/components/SEO";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { DeliveryPartnersList } from "@/components/delivery-partners/DeliveryPartnersList";
import { DeliveryPartnerModal } from "@/components/delivery-partners/DeliveryPartnerModal";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Settings } from "lucide-react";

export default function DeliveryPartnersPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <SEO 
        title="Delivery Partners - Dhanvi Silks Admin"
        description="Manage delivery partners and logistics integrations"
      />
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Delivery Partners</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Manage logistics providers and shipping integrations</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Settings className="h-5 w-5 mr-2" />
                Configure Rates
              </Button>
              <Button 
                onClick={() => setIsModalOpen(true)}
                className="bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add Partner
              </Button>
            </div>
          </div>

          <DeliveryPartnersList />
          <DeliveryPartnerModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
          />
        </div>
      </DashboardLayout>
    </>
  );
}