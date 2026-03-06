import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RefreshCw, CheckCircle, XCircle, Clock, ExternalLink, AlertTriangle } from "lucide-react";
import Image from "next/image";

const syncRecords = [
  {
    id: "SYNC-2026-001",
    orderId: "ORD-2026-001",
    platform: "Shopify",
    platformLogo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=60&h=60&fit=crop",
    status: "success",
    syncedAt: "2026-03-06T10:35:00",
    customer: "Priya Sharma",
    orderAmount: 24500,
    externalOrderId: "SHOP-123456789",
    syncDuration: "2.3s",
    retryCount: 0
  },
  {
    id: "SYNC-2026-002",
    orderId: "ORD-2026-002",
    platform: "Amazon",
    platformLogo: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=60&h=60&fit=crop",
    status: "success",
    syncedAt: "2026-03-06T09:20:00",
    customer: "Anjali Patel",
    orderAmount: 12300,
    externalOrderId: "AMZ-987654321",
    syncDuration: "1.8s",
    retryCount: 0
  },
  {
    id: "SYNC-2026-003",
    orderId: "ORD-2026-003",
    platform: "Flipkart",
    platformLogo: "https://images.unsplash.com/photo-1557821552-17105176677c?w=60&h=60&fit=crop",
    status: "pending",
    syncedAt: "2026-03-06T11:50:00",
    customer: "Kavita Reddy",
    orderAmount: 18700,
    externalOrderId: null,
    syncDuration: null,
    retryCount: 1
  },
  {
    id: "SYNC-2026-004",
    orderId: "ORD-2026-004",
    platform: "Myntra",
    platformLogo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=60&h=60&fit=crop",
    status: "success",
    syncedAt: "2026-03-06T13:25:00",
    customer: "Meera Iyer",
    orderAmount: 32100,
    externalOrderId: "MYN-456789123",
    syncDuration: "3.1s",
    retryCount: 0
  },
  {
    id: "SYNC-2026-005",
    orderId: "ORD-2026-005",
    platform: "Website",
    platformLogo: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=60&h=60&fit=crop",
    status: "failed",
    syncedAt: "2026-03-06T14:15:00",
    customer: "Divya Kumar",
    orderAmount: 8450,
    externalOrderId: null,
    syncDuration: null,
    retryCount: 3,
    error: "API timeout - connection refused"
  },
  {
    id: "SYNC-2026-006",
    orderId: "ORD-2026-006",
    platform: "Shopify",
    platformLogo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=60&h=60&fit=crop",
    status: "success",
    syncedAt: "2026-03-06T15:10:00",
    customer: "Lakshmi Nair",
    orderAmount: 15600,
    externalOrderId: "SHOP-789456123",
    syncDuration: "2.1s",
    retryCount: 0
  }
];

const statusConfig = {
  success: { 
    label: "Synced", 
    color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
    icon: CheckCircle
  },
  pending: { 
    label: "Pending", 
    color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-200",
    icon: Clock
  },
  failed: { 
    label: "Failed", 
    color: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200",
    icon: XCircle
  }
};

export function OrderSyncList() {
  return (
    <div className="space-y-4">
      {syncRecords.map((record) => {
        const StatusIcon = statusConfig[record.status as keyof typeof statusConfig].icon;
        
        return (
          <Card key={record.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden border-2 border-gray-200 dark:border-gray-700">
                    <Image
                      src={record.platformLogo}
                      alt={record.platform}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white font-mono">
                      {record.id}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {new Date(record.syncedAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Platform</p>
                    <p className="font-medium text-gray-900 dark:text-white">{record.platform}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Order ID</p>
                    <p className="font-mono text-sm text-gray-900 dark:text-white">{record.orderId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Customer</p>
                    <p className="font-medium text-gray-900 dark:text-white">{record.customer}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Amount</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      ₹{record.orderAmount.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 items-end">
                  <Badge className={statusConfig[record.status as keyof typeof statusConfig].color}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {statusConfig[record.status as keyof typeof statusConfig].label}
                  </Badge>
                  {record.retryCount > 0 && (
                    <Badge variant="outline" className="text-xs">
                      <AlertTriangle className="h-3 w-3 mr-1" />
                      {record.retryCount} {record.retryCount === 1 ? "retry" : "retries"}
                    </Badge>
                  )}
                </div>
              </div>

              {record.externalOrderId && (
                <div className="mt-4 pt-4 border-t flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">External Order ID</p>
                    <p className="font-mono text-sm text-gray-900 dark:text-white">{record.externalOrderId}</p>
                  </div>
                  {record.syncDuration && (
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Sync Duration</p>
                      <p className="font-medium text-sm text-gray-900 dark:text-white">{record.syncDuration}</p>
                    </div>
                  )}
                  <Button size="sm" variant="ghost">
                    <ExternalLink className="h-4 w-4 mr-1" />
                    View on {record.platform}
                  </Button>
                </div>
              )}

              {record.error && (
                <div className="mt-4 p-3 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-rose-600 dark:text-rose-400 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-rose-900 dark:text-rose-100">Sync Failed</p>
                      <p className="text-sm text-rose-700 dark:text-rose-300 mt-1">{record.error}</p>
                    </div>
                    <Button size="sm" variant="outline" className="border-rose-600 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950">
                      <RefreshCw className="h-4 w-4 mr-1" />
                      Retry
                    </Button>
                  </div>
                </div>
              )}

              {record.status === "pending" && (
                <div className="mt-4 flex justify-end">
                  <Button size="sm" className="bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700">
                    <RefreshCw className="h-4 w-4 mr-1" />
                    Sync Now
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}