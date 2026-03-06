import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Mail, MessageSquare, Clock, TrendingUp } from "lucide-react";
import Image from "next/image";

const abandonedCarts = [
  {
    id: "CART-2026-001",
    customer: {
      name: "Sneha Gupta",
      email: "sneha.gupta@email.com",
      phone: "+91 98765 43220"
    },
    items: [
      {
        name: "Banarasi Silk Saree",
        variant: "Gold - Free Size",
        price: 8450,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=100&h=100&fit=crop"
      },
      {
        name: "Silk Kurta Set",
        variant: "White - M",
        price: 3200,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=100&h=100&fit=crop"
      }
    ],
    total: 14850,
    abandonedAt: "2026-03-06T10:30:00",
    reminderSent: false,
    recoveryPotential: "high"
  },
  {
    id: "CART-2026-002",
    customer: {
      name: "Pooja Verma",
      email: "pooja.verma@email.com",
      phone: "+91 98765 43221"
    },
    items: [
      {
        name: "Designer Silk Lehenga",
        variant: "Pink - L",
        price: 18500,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=100&h=100&fit=crop"
      }
    ],
    total: 18500,
    abandonedAt: "2026-03-06T12:15:00",
    reminderSent: true,
    reminderSentAt: "2026-03-06T14:00:00",
    recoveryPotential: "high"
  },
  {
    id: "CART-2026-003",
    customer: {
      name: "Ritu Singh",
      email: "ritu.singh@email.com",
      phone: "+91 98765 43222"
    },
    items: [
      {
        name: "Kanjivaram Silk Saree",
        variant: "Maroon - Free Size",
        price: 12300,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1583391733981-5de8e7157796?w=100&h=100&fit=crop"
      }
    ],
    total: 12300,
    abandonedAt: "2026-03-05T16:45:00",
    reminderSent: true,
    reminderSentAt: "2026-03-06T09:00:00",
    recoveryPotential: "medium"
  },
  {
    id: "CART-2026-004",
    customer: {
      name: "Shalini Rao",
      email: "shalini.rao@email.com",
      phone: "+91 98765 43223"
    },
    items: [
      {
        name: "Silk Kurta Set",
        variant: "Cream - L",
        price: 3200,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=100&h=100&fit=crop"
      }
    ],
    total: 3200,
    abandonedAt: "2026-03-04T14:20:00",
    reminderSent: true,
    reminderSentAt: "2026-03-05T10:00:00",
    recoveryPotential: "low"
  }
];

const potentialColors = {
  high: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
  medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-200",
  low: "bg-gray-100 text-gray-800 dark:bg-gray-950 dark:text-gray-200"
};

export function AbandonedCartsList() {
  const getTimeSince = (date: string) => {
    const hours = Math.floor((Date.now() - new Date(date).getTime()) / (1000 * 60 * 60));
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="space-y-4">
      {abandonedCarts.map((cart) => (
        <Card key={cart.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-gradient-to-br from-amber-100 to-rose-100 dark:from-amber-950 dark:to-rose-950">
                  <ShoppingCart className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white font-mono">
                    {cart.id}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Abandoned {getTimeSince(cart.abandonedAt)}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Badge className={potentialColors[cart.recoveryPotential as keyof typeof potentialColors]}>
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {cart.recoveryPotential.toUpperCase()} Recovery
                </Badge>
                {cart.reminderSent && (
                  <Badge variant="outline">
                    Reminder Sent
                  </Badge>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Customer</p>
                <p className="font-medium text-gray-900 dark:text-white">{cart.customer.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{cart.customer.email}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{cart.customer.phone}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Cart Value</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ₹{cart.total.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {cart.items.length} {cart.items.length === 1 ? "item" : "items"}
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Cart Items</p>
              <div className="space-y-2">
                {cart.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-white dark:bg-gray-950 rounded-lg border border-gray-200 dark:border-gray-800">
                    <div className="relative w-12 h-12 rounded overflow-hidden bg-gray-100 dark:bg-gray-800">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 dark:text-white text-sm">{item.name}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{item.variant}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t">
              <Button className="flex-1 bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700">
                <Mail className="h-4 w-4 mr-2" />
                Send Email Reminder
              </Button>
              <Button variant="outline" className="flex-1">
                <MessageSquare className="h-4 w-4 mr-2" />
                Send SMS
              </Button>
            </div>

            {cart.reminderSent && cart.reminderSentAt && (
              <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
                Last reminder sent {getTimeSince(cart.reminderSentAt)}
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}