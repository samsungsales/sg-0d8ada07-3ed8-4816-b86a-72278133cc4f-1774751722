import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreditCard, Settings, Eye, EyeOff, CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const paymentGateways = [
  {
    id: "razorpay",
    name: "Razorpay",
    logo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=100&h=100&fit=crop",
    status: "active",
    description: "Accept payments via UPI, Cards, Netbanking, Wallets",
    fees: "2% + ₹3 per transaction",
    supportedMethods: ["UPI", "Cards", "Netbanking", "Wallets"],
    keyId: "rzp_test_****",
    keySecret: "****",
    webhookUrl: "https://yoursite.com/api/razorpay/webhook",
    testMode: true,
    connectionStatus: "connected"
  },
  {
    id: "stripe",
    name: "Stripe",
    logo: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=100&h=100&fit=crop",
    status: "active",
    description: "International payment gateway for global transactions",
    fees: "2.9% + ₹2 per transaction",
    supportedMethods: ["Cards", "Apple Pay", "Google Pay"],
    keyId: "pk_test_****",
    keySecret: "****",
    webhookUrl: "https://yoursite.com/api/stripe/webhook",
    testMode: true,
    connectionStatus: "connected"
  },
  {
    id: "payu",
    name: "PayU",
    logo: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=100&h=100&fit=crop",
    status: "inactive",
    description: "Popular payment gateway for Indian businesses",
    fees: "2% + ₹3 per transaction",
    supportedMethods: ["UPI", "Cards", "Netbanking", "EMI"],
    keyId: "****",
    keySecret: "****",
    webhookUrl: "https://yoursite.com/api/payu/webhook",
    testMode: false,
    connectionStatus: "disconnected"
  },
  {
    id: "phonepe",
    name: "PhonePe",
    logo: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100&h=100&fit=crop",
    status: "inactive",
    description: "Accept PhonePe payments and UPI",
    fees: "1.5% per transaction",
    supportedMethods: ["UPI", "PhonePe Wallet"],
    keyId: "****",
    keySecret: "****",
    webhookUrl: "https://yoursite.com/api/phonepe/webhook",
    testMode: false,
    connectionStatus: "not_configured"
  },
  {
    id: "paytm",
    name: "Paytm",
    logo: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=100&h=100&fit=crop",
    status: "inactive",
    description: "Paytm wallet and payment gateway",
    fees: "2% per transaction",
    supportedMethods: ["Paytm Wallet", "UPI", "Cards"],
    keyId: "****",
    keySecret: "****",
    webhookUrl: "https://yoursite.com/api/paytm/webhook",
    testMode: false,
    connectionStatus: "not_configured"
  }
];

const connectionStatusConfig = {
  connected: { 
    label: "Connected", 
    color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
    icon: CheckCircle
  },
  disconnected: { 
    label: "Disconnected", 
    color: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200",
    icon: XCircle
  },
  not_configured: { 
    label: "Not Configured", 
    color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-200",
    icon: AlertTriangle
  }
};

export function PaymentGatewayList() {
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});

  const toggleKeyVisibility = (gatewayId: string) => {
    setShowKeys(prev => ({ ...prev, [gatewayId]: !prev[gatewayId] }));
  };

  return (
    <div className="space-y-6">
      {paymentGateways.map((gateway) => {
        const StatusIcon = connectionStatusConfig[gateway.connectionStatus as keyof typeof connectionStatusConfig].icon;
        const isKeyVisible = showKeys[gateway.id] || false;

        return (
          <Card key={gateway.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden border-2 border-gray-200 dark:border-gray-700 bg-white">
                    <Image
                      src={gateway.logo}
                      alt={gateway.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {gateway.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {gateway.description}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className={connectionStatusConfig[gateway.connectionStatus as keyof typeof connectionStatusConfig].color}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {connectionStatusConfig[gateway.connectionStatus as keyof typeof connectionStatusConfig].label}
                      </Badge>
                      {gateway.testMode && (
                        <Badge variant="outline" className="text-xs">
                          Test Mode
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Transaction Fees</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">{gateway.fees}</p>
                  </div>
                  <Switch checked={gateway.status === "active"} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor={`${gateway.id}-key-id`}>API Key / Merchant ID</Label>
                    <div className="relative mt-1">
                      <Input
                        id={`${gateway.id}-key-id`}
                        type={isKeyVisible ? "text" : "password"}
                        value={gateway.keyId}
                        placeholder="Enter API Key"
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => toggleKeyVisibility(gateway.id)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                      >
                        {isKeyVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor={`${gateway.id}-key-secret`}>API Secret / Salt</Label>
                    <div className="relative mt-1">
                      <Input
                        id={`${gateway.id}-key-secret`}
                        type={isKeyVisible ? "text" : "password"}
                        value={gateway.keySecret}
                        placeholder="Enter API Secret"
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => toggleKeyVisibility(gateway.id)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                      >
                        {isKeyVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor={`${gateway.id}-webhook`}>Webhook URL</Label>
                    <Input
                      id={`${gateway.id}-webhook`}
                      value={gateway.webhookUrl}
                      placeholder="Enter Webhook URL"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label>Supported Payment Methods</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {gateway.supportedMethods.map((method, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {method}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t">
                <div className="flex items-center gap-2">
                  <Switch id={`${gateway.id}-test-mode`} defaultChecked={gateway.testMode} />
                  <Label htmlFor={`${gateway.id}-test-mode`} className="text-sm cursor-pointer">
                    Enable Test Mode
                  </Label>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Test Payment
                  </Button>
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Advanced Settings
                  </Button>
                  <Button 
                    size="sm"
                    className="bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700"
                  >
                    Save Configuration
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}