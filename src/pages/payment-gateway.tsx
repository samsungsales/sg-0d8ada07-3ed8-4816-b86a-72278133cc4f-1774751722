import { SEO } from "@/components/SEO";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { PaymentGatewayList } from "@/components/payment-gateway/PaymentGatewayList";
import { Button } from "@/components/ui/button";
import { Plus, RefreshCw } from "lucide-react";

export default function PaymentGatewayPage() {
  return (
    <>
      <SEO 
        title="Payment Gateway - Dhanvi Silks Admin"
        description="Configure payment gateway integrations for the main website"
      />
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Payment Gateway</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Manage payment gateway integrations for your website</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <RefreshCw className="h-5 w-5 mr-2" />
                Test Connection
              </Button>
              <Button className="bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700">
                <Plus className="h-5 w-5 mr-2" />
                Add Gateway
              </Button>
            </div>
          </div>

          <PaymentGatewayList />
        </div>
      </DashboardLayout>
    </>
  );
}