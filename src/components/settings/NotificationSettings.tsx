import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { Mail, MessageSquare, Bell, Save } from "lucide-react";

export function NotificationSettings() {
  const [settings, setSettings] = useState({
    emailEnabled: true,
    smsEnabled: true,
    smtpHost: "smtp.gmail.com",
    smtpPort: "587",
    smtpUser: "",
    smtpPassword: "",
    smsProvider: "twilio",
    smsApiKey: "",
    smsApiSecret: "",
    fromEmail: "noreply@dhanvisilks.com",
    fromName: "Dhanvi Silks",
    orderConfirmation: true,
    orderShipped: true,
    orderDelivered: true,
    paymentReceived: true,
    paymentFailed: false,
    abandonedCart: true,
    lowStock: true,
  });

  const handleSave = () => {
    console.log("Saving notification settings:", settings);
    // Add save logic here
  };

  return (
    <div className="space-y-6">
      {/* Email Configuration */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-primary" />
            <CardTitle>Email Configuration</CardTitle>
          </div>
          <CardDescription>Configure SMTP settings for sending emails</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="email-enabled">Enable Email Notifications</Label>
              <p className="text-sm text-muted-foreground">Send automated emails to customers</p>
            </div>
            <Switch
              id="email-enabled"
              checked={settings.emailEnabled}
              onCheckedChange={(checked) => setSettings({ ...settings, emailEnabled: checked })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="smtp-host">SMTP Host</Label>
              <Input
                id="smtp-host"
                placeholder="smtp.gmail.com"
                value={settings.smtpHost}
                onChange={(e) => setSettings({ ...settings, smtpHost: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="smtp-port">SMTP Port</Label>
              <Input
                id="smtp-port"
                placeholder="587"
                value={settings.smtpPort}
                onChange={(e) => setSettings({ ...settings, smtpPort: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="smtp-user">SMTP Username</Label>
              <Input
                id="smtp-user"
                type="email"
                placeholder="your-email@gmail.com"
                value={settings.smtpUser}
                onChange={(e) => setSettings({ ...settings, smtpUser: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="smtp-password">SMTP Password</Label>
              <Input
                id="smtp-password"
                type="password"
                placeholder="••••••••"
                value={settings.smtpPassword}
                onChange={(e) => setSettings({ ...settings, smtpPassword: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="from-email">From Email</Label>
              <Input
                id="from-email"
                type="email"
                placeholder="noreply@dhanvisilks.com"
                value={settings.fromEmail}
                onChange={(e) => setSettings({ ...settings, fromEmail: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="from-name">From Name</Label>
              <Input
                id="from-name"
                placeholder="Dhanvi Silks"
                value={settings.fromName}
                onChange={(e) => setSettings({ ...settings, fromName: e.target.value })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* SMS Configuration */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            <CardTitle>SMS Configuration</CardTitle>
          </div>
          <CardDescription>Configure SMS provider for sending text messages</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="sms-enabled">Enable SMS Notifications</Label>
              <p className="text-sm text-muted-foreground">Send automated SMS to customers</p>
            </div>
            <Switch
              id="sms-enabled"
              checked={settings.smsEnabled}
              onCheckedChange={(checked) => setSettings({ ...settings, smsEnabled: checked })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="sms-provider">SMS Provider</Label>
              <Select
                value={settings.smsProvider}
                onValueChange={(value) => setSettings({ ...settings, smsProvider: value })}
              >
                <SelectTrigger id="sms-provider">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="twilio">Twilio</SelectItem>
                  <SelectItem value="msg91">MSG91</SelectItem>
                  <SelectItem value="aws-sns">AWS SNS</SelectItem>
                  <SelectItem value="vonage">Vonage</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="sms-api-key">API Key / Account SID</Label>
              <Input
                id="sms-api-key"
                placeholder="Your API Key"
                value={settings.smsApiKey}
                onChange={(e) => setSettings({ ...settings, smsApiKey: e.target.value })}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="sms-api-secret">API Secret / Auth Token</Label>
              <Input
                id="sms-api-secret"
                type="password"
                placeholder="Your API Secret"
                value={settings.smsApiSecret}
                onChange={(e) => setSettings({ ...settings, smsApiSecret: e.target.value })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Triggers */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            <CardTitle>Notification Triggers</CardTitle>
          </div>
          <CardDescription>Choose which events trigger notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="order-confirmation">Order Confirmation</Label>
                <p className="text-sm text-muted-foreground">Send when order is placed</p>
              </div>
              <Switch
                id="order-confirmation"
                checked={settings.orderConfirmation}
                onCheckedChange={(checked) => setSettings({ ...settings, orderConfirmation: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="order-shipped">Order Shipped</Label>
                <p className="text-sm text-muted-foreground">Send when order is shipped</p>
              </div>
              <Switch
                id="order-shipped"
                checked={settings.orderShipped}
                onCheckedChange={(checked) => setSettings({ ...settings, orderShipped: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="order-delivered">Order Delivered</Label>
                <p className="text-sm text-muted-foreground">Send when order is delivered</p>
              </div>
              <Switch
                id="order-delivered"
                checked={settings.orderDelivered}
                onCheckedChange={(checked) => setSettings({ ...settings, orderDelivered: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="payment-received">Payment Received</Label>
                <p className="text-sm text-muted-foreground">Send when payment is successful</p>
              </div>
              <Switch
                id="payment-received"
                checked={settings.paymentReceived}
                onCheckedChange={(checked) => setSettings({ ...settings, paymentReceived: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="payment-failed">Payment Failed</Label>
                <p className="text-sm text-muted-foreground">Send when payment fails</p>
              </div>
              <Switch
                id="payment-failed"
                checked={settings.paymentFailed}
                onCheckedChange={(checked) => setSettings({ ...settings, paymentFailed: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="abandoned-cart">Abandoned Cart Reminder</Label>
                <p className="text-sm text-muted-foreground">Send reminder for abandoned carts</p>
              </div>
              <Switch
                id="abandoned-cart"
                checked={settings.abandonedCart}
                onCheckedChange={(checked) => setSettings({ ...settings, abandonedCart: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="low-stock">Low Stock Alert</Label>
                <p className="text-sm text-muted-foreground">Send when product stock is low</p>
              </div>
              <Switch
                id="low-stock"
                checked={settings.lowStock}
                onCheckedChange={(checked) => setSettings({ ...settings, lowStock: checked })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} size="lg">
          <Save className="mr-2 h-4 w-4" />
          Save Settings
        </Button>
      </div>
    </div>
  );
}