import { SEO } from "@/components/SEO";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { ProductsList } from "@/components/products/ProductsList";
import { ProductUploadModal } from "@/components/products/ProductUploadModal";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function ProductsPage() {
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  return (
    <>
      <SEO 
        title="Products - Dhanvi Silks Admin"
        description="Manage products with color variants and sizes"
      />
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Products</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Manage your silk products, variants, and inventory</p>
            </div>
            <Button 
              onClick={() => setIsUploadOpen(true)}
              className="bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Product
            </Button>
          </div>

          <ProductsList />
          <ProductUploadModal 
            isOpen={isUploadOpen} 
            onClose={() => setIsUploadOpen(false)} 
          />
        </div>
      </DashboardLayout>
    </>
  );
}