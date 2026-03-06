import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Truck, MapPin, Package, Clock, TrendingUp, Edit, Trash2 } from "lucide-react";
import Image from "next/image";

const deliveryPartners = [
  {
    id: "DP-001",
    name: "BlueDart",
    logo: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=100&h=100&fit=crop",
    status: "active",
    type: "express",
    coverage: "Pan India",
    deliveryTime: "2-3 days",
    rating: 4.5,
    totalOrders: 1245,
    successRate: 98.5,
    avgCost: 85,
    features: ["Real-time tracking", "Cash on Delivery", "Insurance"],
    apiStatus: "connected"
  },
  {
    id: "DP-002",
    name: "Delhivery",
    logo: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=100&h=100&fit=crop",
    status: "active",
    type: "standard",
    coverage: "Pan India",
    deliveryTime: "3-5 days",
    rating: 4.3,
    totalOrders: 2341,
    successRate: 97.2,
    avgCost: 65,
    features: ["Real-time tracking", "Cash on Delivery", "Return handling"],
    apiStatus: "connected"
  },
  {
    id: "DP-003",
    name: "DTDC",
    logo: "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?w=100&h=100&fit=crop",
    status: "active",
    type: "economy",
    coverage: "Pan India",
    deliveryTime: "4-6 days",
    rating: 4.1,
    totalOrders: 856,
    successRate: 95.8,
    avgCost: 55,
    features: ["Cash on Delivery", "Bulk shipping"],
    apiStatus: "connected"
  },
  {
    id: "DP-004",
    name: "FedEx",
    logo: "https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=100&h=100&fit=crop",
    status: "inactive",
    type: "express",
    coverage: "Metro Cities",
    deliveryTime: "1-2 days",
    rating: 4.7,
    totalOrders: 423,
    successRate: 99.1,
    avgCost: 125,
    features: ["Real-time tracking", "Insurance", "Same-day delivery"],
    apiStatus: "disconnected"
  },
  {
    id: "DP-005",
    name: "Shadowfax",
    logo: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=100&h=100&fit=crop",
    status: "active",
    type: "hyperlocal",
    coverage: "Select Cities",
    deliveryTime: "Same day",
    rating: 4.4,
    totalOrders: 189,
    successRate: 96.7,
    avgCost: 45,
    features: ["Same-day delivery", "Real-time tracking"],
    apiStatus: "connected"
  }
];

const typeColors = {
  express: "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-200",
  standard: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200",
  economy: "bg-gray-100 text-gray-800 dark:bg-gray-950 dark:text-gray-200",
  hyperlocal: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200"
};

export function DeliveryPartnersList() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {deliveryPartners.map((partner) => (
        <Card key={partner.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-lg overflow-hidden border-2 border-gray-200 dark:border-gray-700">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {partner.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className={typeColors[partner.type as keyof typeof typeColors]}>
                      {partner.type}
                    </Badge>
                    <Badge 
                      variant={partner.apiStatus === "connected" ? "default" : "outline"}
                      className={partner.apiStatus === "connected" 
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200" 
                        : ""}
                    >
                      {partner.apiStatus}
                    </Badge>
                  </div>
                </div>
              </div>
              <Switch checked={partner.status === "active"} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Coverage</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{partner.coverage}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Delivery Time</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{partner.deliveryTime}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Total Orders</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {partner.totalOrders.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Success Rate</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{partner.successRate}%</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Average Cost</span>
                <span className="text-lg font-bold text-gray-900 dark:text-white">
                  ₹{partner.avgCost}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Rating</span>
                <div className="flex items-center gap-1">
                  <span className="text-lg font-bold text-amber-600 dark:text-amber-400">
                    {partner.rating}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">/ 5.0</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t">
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">Features</p>
              <div className="flex flex-wrap gap-2">
                {partner.features.map((feature, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t">
              <Button variant="outline" className="flex-1">
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
              <Button variant="outline" className="flex-1 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950">
                <Trash2 className="h-4 w-4 mr-2" />
                Remove
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}