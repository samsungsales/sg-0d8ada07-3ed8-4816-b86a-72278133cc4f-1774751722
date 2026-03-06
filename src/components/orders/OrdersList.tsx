import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, Package, Truck, CheckCircle, XCircle } from "lucide-react";

interface OrdersListProps {
  onSelectOrder: (orderId: string) => void;
}

const orders = [
  {
    id: "ORD-2026-001",
    customer: {
      name: "Priya Sharma",
      email: "priya.sharma@email.com",
      phone: "+91 98765 43210"
    },
    items: 3,
    total: 24500,
    status: "delivered",
    paymentStatus: "paid",
    date: "2026-03-05T10:30:00",
    shippingAddress: "123 MG Road, Bangalore, Karnataka 560001",
    trackingNumber: "TRACK123456789"
  },
  {
    id: "ORD-2026-002",
    customer: {
      name: "Anjali Patel",
      email: "anjali.patel@email.com",
      phone: "+91 98765 43211"
    },
    items: 1,
    total: 12300,
    status: "shipped",
    paymentStatus: "paid",
    date: "2026-03-06T09:15:00",
    shippingAddress: "456 Park Street, Mumbai, Maharashtra 400001",
    trackingNumber: "TRACK987654321"
  },
  {
    id: "ORD-2026-003",
    customer: {
      name: "Kavita Reddy",
      email: "kavita.reddy@email.com",
      phone: "+91 98765 43212"
    },
    items: 2,
    total: 18700,
    status: "processing",
    paymentStatus: "paid",
    date: "2026-03-06T11:45:00",
    shippingAddress: "789 Anna Salai, Chennai, Tamil Nadu 600002",
    trackingNumber: null
  },
  {
    id: "ORD-2026-004",
    customer: {
      name: "Meera Iyer",
      email: "meera.iyer@email.com",
      phone: "+91 98765 43213"
    },
    items: 4,
    total: 32100,
    status: "confirmed",
    paymentStatus: "paid",
    date: "2026-03-06T13:20:00",
    shippingAddress: "321 MG Road, Pune, Maharashtra 411001",
    trackingNumber: null
  },
  {
    id: "ORD-2026-005",
    customer: {
      name: "Divya Kumar",
      email: "divya.kumar@email.com",
      phone: "+91 98765 43214"
    },
    items: 1,
    total: 8450,
    status: "pending",
    paymentStatus: "pending",
    date: "2026-03-06T14:10:00",
    shippingAddress: "654 Lake Road, Hyderabad, Telangana 500001",
    trackingNumber: null
  }
];

const statusConfig = {
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-200", icon: Package },
  confirmed: { label: "Confirmed", color: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200", icon: CheckCircle },
  processing: { label: "Processing", color: "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-200", icon: Package },
  shipped: { label: "Shipped", color: "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200", icon: Truck },
  delivered: { label: "Delivered", color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200", icon: CheckCircle },
  cancelled: { label: "Cancelled", color: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200", icon: XCircle }
};

const paymentStatusConfig = {
  paid: { label: "Paid", color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200" },
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-200" },
  failed: { label: "Failed", color: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200" }
};

export function OrdersList({ onSelectOrder }: OrdersListProps) {
  return (
    <div className="space-y-4">
      {orders.map((order) => {
        const StatusIcon = statusConfig[order.status as keyof typeof statusConfig].icon;
        
        return (
          <Card key={order.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                <div className="flex-1 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white font-mono">
                        {order.id}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {new Date(order.date).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge className={statusConfig[order.status as keyof typeof statusConfig].color}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {statusConfig[order.status as keyof typeof statusConfig].label}
                      </Badge>
                      <Badge className={paymentStatusConfig[order.paymentStatus as keyof typeof paymentStatusConfig].color}>
                        {paymentStatusConfig[order.paymentStatus as keyof typeof paymentStatusConfig].label}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Customer</p>
                      <p className="font-medium text-gray-900 dark:text-white">{order.customer.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{order.customer.email}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{order.customer.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Shipping Address</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white line-clamp-2">
                        {order.shippingAddress}
                      </p>
                      {order.trackingNumber && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          Tracking: <span className="font-mono">{order.trackingNumber}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center gap-6">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Items</p>
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{order.items}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
                        <p className="text-lg font-bold text-gray-900 dark:text-white">
                          ₹{order.total.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <Button 
                      onClick={() => onSelectOrder(order.id)}
                      variant="outline"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}