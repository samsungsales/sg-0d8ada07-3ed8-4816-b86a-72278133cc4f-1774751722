import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CreditCard, Smartphone, Building, Wallet, Banknote, ExternalLink, Download } from "lucide-react";

const payments = [
  {
    id: "PAY-2026-001",
    orderId: "ORD-2026-001",
    transactionId: "TXN123456789",
    customer: "Priya Sharma",
    amount: 24500,
    method: "upi",
    provider: "Google Pay",
    status: "success",
    date: "2026-03-05T10:35:00",
    utr: "UTR987654321"
  },
  {
    id: "PAY-2026-002",
    orderId: "ORD-2026-002",
    transactionId: "TXN987654321",
    customer: "Anjali Patel",
    amount: 12300,
    method: "card",
    provider: "Visa **** 4567",
    status: "success",
    date: "2026-03-06T09:20:00",
    utr: null
  },
  {
    id: "PAY-2026-003",
    orderId: "ORD-2026-003",
    transactionId: "TXN456789123",
    customer: "Kavita Reddy",
    amount: 18700,
    method: "netbanking",
    provider: "HDFC Bank",
    status: "success",
    date: "2026-03-06T11:50:00",
    utr: "UTR456789123"
  },
  {
    id: "PAY-2026-004",
    orderId: "ORD-2026-004",
    transactionId: "TXN321654987",
    customer: "Meera Iyer",
    amount: 32100,
    method: "wallet",
    provider: "Paytm",
    status: "success",
    date: "2026-03-06T13:25:00",
    utr: null
  },
  {
    id: "PAY-2026-005",
    orderId: "ORD-2026-005",
    transactionId: "TXN147258369",
    customer: "Divya Kumar",
    amount: 8450,
    method: "upi",
    provider: "PhonePe",
    status: "pending",
    date: "2026-03-06T14:15:00",
    utr: null
  },
  {
    id: "PAY-2026-006",
    orderId: "ORD-2026-006",
    transactionId: "TXN963852741",
    customer: "Lakshmi Nair",
    amount: 15600,
    method: "card",
    provider: "Mastercard **** 8901",
    status: "failed",
    date: "2026-03-06T15:10:00",
    utr: null
  }
];

const methodIcons = {
  upi: Smartphone,
  card: CreditCard,
  netbanking: Building,
  wallet: Wallet,
  cod: Banknote
};

const statusConfig = {
  success: { label: "Success", color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200" },
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-200" },
  failed: { label: "Failed", color: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200" },
  refunded: { label: "Refunded", color: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200" }
};

export function PaymentsList() {
  return (
    <div className="space-y-4">
      {payments.map((payment) => {
        const MethodIcon = methodIcons[payment.method as keyof typeof methodIcons];
        
        return (
          <Card key={payment.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-amber-100 to-rose-100 dark:from-amber-950 dark:to-rose-950">
                    <MethodIcon className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white font-mono">
                      {payment.id}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {new Date(payment.date).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Order ID</p>
                    <p className="font-medium text-gray-900 dark:text-white font-mono text-sm">
                      {payment.orderId}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Customer</p>
                    <p className="font-medium text-gray-900 dark:text-white">{payment.customer}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Method</p>
                    <p className="font-medium text-gray-900 dark:text-white capitalize">
                      {payment.method === "upi" ? "UPI" : payment.method}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{payment.provider}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Amount</p>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">
                      ₹{payment.amount.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge className={statusConfig[payment.status as keyof typeof statusConfig].color}>
                    {statusConfig[payment.status as keyof typeof statusConfig].label}
                  </Badge>
                  {payment.status === "success" && (
                    <Button size="sm" variant="outline">
                      <Download className="h-4 w-4 mr-1" />
                      Receipt
                    </Button>
                  )}
                </div>
              </div>

              {payment.utr && (
                <div className="mt-4 pt-4 border-t flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Transaction ID</p>
                    <p className="font-mono text-sm text-gray-900 dark:text-white">{payment.transactionId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">UTR Number</p>
                    <p className="font-mono text-sm text-gray-900 dark:text-white">{payment.utr}</p>
                  </div>
                  <Button size="sm" variant="ghost">
                    <ExternalLink className="h-4 w-4 mr-1" />
                    View Details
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