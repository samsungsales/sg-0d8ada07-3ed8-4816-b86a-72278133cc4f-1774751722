import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const orders = [
  { id: "ORD-001", customer: "Priya Sharma", amount: "₹8,450", status: "completed", date: "2026-03-06" },
  { id: "ORD-002", customer: "Rajesh Kumar", amount: "₹12,300", status: "processing", date: "2026-03-06" },
  { id: "ORD-003", customer: "Anita Patel", amount: "₹6,750", status: "pending", date: "2026-03-05" },
  { id: "ORD-004", customer: "Vikram Singh", amount: "₹15,200", status: "completed", date: "2026-03-05" },
  { id: "ORD-005", customer: "Meera Reddy", amount: "₹9,100", status: "processing", date: "2026-03-04" },
];

const statusColors = {
  completed: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
  processing: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200",
  pending: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200",
};

export function RecentOrders() {
  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Orders</CardTitle>
        <Link href="/orders">
          <Button variant="ghost" size="sm">
            View All
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white">{order.id}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{order.customer}</p>
              </div>
              <div className="flex items-center gap-4">
                <p className="font-semibold text-gray-900 dark:text-white">{order.amount}</p>
                <Badge className={statusColors[order.status as keyof typeof statusColors]}>
                  {order.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}