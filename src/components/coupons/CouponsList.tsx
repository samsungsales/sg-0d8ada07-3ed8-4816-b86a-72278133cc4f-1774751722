import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Copy, Percent, Tag } from "lucide-react";
import { Switch } from "@/components/ui/switch";

const coupons = [
  {
    id: 1,
    code: "SUMMER50",
    description: "50% off on all summer collection",
    discountType: "percentage",
    discountValue: 50,
    minPurchase: 2000,
    maxDiscount: 5000,
    usageLimit: 100,
    usedCount: 45,
    startDate: "2026-06-01",
    endDate: "2026-06-30",
    isActive: true,
  },
  {
    id: 2,
    code: "FLAT500",
    description: "Flat ₹500 off on orders above ₹3000",
    discountType: "fixed",
    discountValue: 500,
    minPurchase: 3000,
    maxDiscount: null,
    usageLimit: 200,
    usedCount: 89,
    startDate: "2026-03-01",
    endDate: "2026-12-31",
    isActive: true,
  },
  {
    id: 3,
    code: "FIRSTORDER",
    description: "20% off for first-time customers",
    discountType: "percentage",
    discountValue: 20,
    minPurchase: 1000,
    maxDiscount: 2000,
    usageLimit: 500,
    usedCount: 234,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    isActive: true,
  },
  {
    id: 4,
    code: "WEDDING25",
    description: "25% off on wedding collection",
    discountType: "percentage",
    discountValue: 25,
    minPurchase: 5000,
    maxDiscount: 10000,
    usageLimit: 50,
    usedCount: 50,
    startDate: "2026-02-01",
    endDate: "2026-03-31",
    isActive: false,
  },
];

export function CouponsList() {
  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {coupons.map((coupon) => (
        <Card key={coupon.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-amber-100 to-rose-100 dark:from-amber-950 dark:to-rose-950">
                    {coupon.discountType === "percentage" ? (
                      <Percent className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                    ) : (
                      <Tag className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white font-mono">
                        {coupon.code}
                      </h3>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyCode(coupon.code)}
                        className="h-6 w-6 p-0"
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {coupon.description}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={coupon.isActive} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600 dark:text-gray-400">Discount:</span>
                <p className="font-bold text-gray-900 dark:text-white">
                  {coupon.discountType === "percentage" 
                    ? `${coupon.discountValue}%` 
                    : `₹${coupon.discountValue}`
                  }
                </p>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">Min Purchase:</span>
                <p className="font-bold text-gray-900 dark:text-white">
                  ₹{coupon.minPurchase.toLocaleString()}
                </p>
              </div>
              {coupon.maxDiscount && (
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Max Discount:</span>
                  <p className="font-bold text-gray-900 dark:text-white">
                    ₹{coupon.maxDiscount.toLocaleString()}
                  </p>
                </div>
              )}
              <div>
                <span className="text-gray-600 dark:text-gray-400">Usage:</span>
                <p className="font-bold text-gray-900 dark:text-white">
                  {coupon.usedCount} / {coupon.usageLimit}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Valid from:</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {new Date(coupon.startDate).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Valid until:</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {new Date(coupon.endDate).toLocaleDateString()}
                </span>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button size="sm" variant="outline" className="flex-1">
                <Edit className="h-4 w-4 mr-1" />
                Edit
              </Button>
              <Button size="sm" variant="outline" className="text-rose-600 hover:text-rose-700">
                <Trash2 className="h-4 w-4 mr-1" />
                Delete
              </Button>
            </div>

            {coupon.usedCount >= coupon.usageLimit && (
              <Badge className="w-full justify-center bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200">
                Usage Limit Reached
              </Badge>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}