import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { MessageSquare, Edit, Eye, Save, X, AlertCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface SMSTemplate {
  id: string;
  name: string;
  message: string;
  trigger: string;
  variables: string[];
  charCount: number;
}

export function SMSTemplates() {
  const [templates, setTemplates] = useState<SMSTemplate[]>([
    {
      id: "1",
      name: "Order Confirmation",
      message: "Hi {{customer_name}}, your order {{order_id}} worth ₹{{amount}} has been confirmed. Track: {{tracking_url}} - Dhanvi Silks",
      trigger: "Order Placed",
      variables: ["customer_name", "order_id", "amount", "tracking_url"],
      charCount: 0,
    },
    {
      id: "2",
      name: "Order Shipped",
      message: "Your order {{order_id}} has been shipped via {{carrier}}. Track: {{tracking_url}} Expected delivery: {{delivery_date}} - Dhanvi Silks",
      trigger: "Order Shipped",
      variables: ["order_id", "carrier", "tracking_url", "delivery_date"],
      charCount: 0,
    },
    {
      id: "3",
      name: "Order Delivered",
      message: "Your order {{order_id}} has been delivered! Thank you for shopping with Dhanvi Silks. Rate your experience: {{review_url}}",
      trigger: "Order Delivered",
      variables: ["order_id", "review_url"],
      charCount: 0,
    },
    {
      id: "4",
      name: "Payment Success",
      message: "Payment of ₹{{amount}} received for order {{order_id}}. Payment ID: {{payment_id}} - Dhanvi Silks",
      trigger: "Payment Received",
      variables: ["amount", "order_id", "payment_id"],
      charCount: 0,
    },
    {
      id: "5",
      name: "Abandoned Cart",
      message: "Hi {{customer_name}}, you left {{item_count}} items in your cart worth ₹{{cart_total}}. Complete your purchase: {{checkout_url}} - Dhanvi Silks",
      trigger: "Cart Abandoned",
      variables: ["customer_name", "item_count", "cart_total", "checkout_url"],
      charCount: 0,
    },
    {
      id: "6",
      name: "OTP Verification",
      message: "Your OTP for Dhanvi Silks is {{otp}}. Valid for 10 minutes. Do not share with anyone.",
      trigger: "OTP Request",
      variables: ["otp"],
      charCount: 0,
    },
  ]);

  const [selectedTemplate, setSelectedTemplate] = useState<SMSTemplate | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isPreview, setIsPreview] = useState(false);

  // Calculate character count
  const calculateCharCount = (message: string): number => {
    return message.length;
  };

  const getSMSCount = (charCount: number): number => {
    if (charCount <= 160) return 1;
    return Math.ceil(charCount / 153);
  };

  const handleEdit = (template: SMSTemplate) => {
    const charCount = calculateCharCount(template.message);
    setSelectedTemplate({ ...template, charCount });
    setIsEditing(true);
  };

  const handlePreview = (template: SMSTemplate) => {
    const charCount = calculateCharCount(template.message);
    setSelectedTemplate({ ...template, charCount });
    setIsPreview(true);
  };

  const handleSave = () => {
    if (selectedTemplate) {
      const charCount = calculateCharCount(selectedTemplate.message);
      const updatedTemplate = { ...selectedTemplate, charCount };
      setTemplates(templates.map(t => t.id === updatedTemplate.id ? updatedTemplate : t));
      setIsEditing(false);
      setSelectedTemplate(null);
    }
  };

  const handleMessageChange = (message: string) => {
    if (selectedTemplate) {
      const charCount = calculateCharCount(message);
      setSelectedTemplate({ ...selectedTemplate, message, charCount });
    }
  };

  return (
    <>
      <div className="grid gap-6">
        {templates.map((template) => {
          const charCount = calculateCharCount(template.message);
          const smsCount = getSMSCount(charCount);
          
          return (
            <Card key={template.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-5 w-5 text-primary" />
                      <CardTitle>{template.name}</CardTitle>
                    </div>
                    <CardDescription>Trigger: {template.trigger}</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handlePreview(template)}>
                      <Eye className="h-4 w-4 mr-1" />
                      Preview
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleEdit(template)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="border rounded-lg p-3 bg-muted/30">
                    <p className="text-sm">{template.message}</p>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex gap-4">
                      <span className="text-muted-foreground">
                        Characters: <span className="font-medium text-foreground">{charCount}</span>
                      </span>
                      <span className="text-muted-foreground">
                        SMS Count: <span className="font-medium text-foreground">{smsCount}</span>
                      </span>
                    </div>
                    {charCount > 160 && (
                      <Badge variant="secondary" className="text-xs">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        Multiple SMS
                      </Badge>
                    )}
                  </div>

                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Available Variables:</p>
                    <div className="flex flex-wrap gap-2">
                      {template.variables.map((variable) => (
                        <Badge key={variable} variant="secondary" className="font-mono text-xs">
                          {`{{${variable}}}`}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit SMS Template</DialogTitle>
          </DialogHeader>
          {selectedTemplate && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="template-name">Template Name</Label>
                <Input
                  id="template-name"
                  value={selectedTemplate.name}
                  onChange={(e) => setSelectedTemplate({ ...selectedTemplate, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="template-message">SMS Message</Label>
                  <div className="text-sm text-muted-foreground">
                    {selectedTemplate.charCount} chars | {getSMSCount(selectedTemplate.charCount)} SMS
                  </div>
                </div>
                <Textarea
                  id="template-message"
                  value={selectedTemplate.message}
                  onChange={(e) => handleMessageChange(e.target.value)}
                  rows={6}
                  className="font-mono text-sm"
                  placeholder="Use {{variable_name}} for dynamic content"
                />
                {selectedTemplate.charCount > 160 && (
                  <p className="text-sm text-amber-600 flex items-center gap-1">
                    <AlertCircle className="h-4 w-4" />
                    This message will be sent as {getSMSCount(selectedTemplate.charCount)} SMS
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Available Variables</Label>
                <div className="flex flex-wrap gap-2">
                  {selectedTemplate.variables.map((variable) => (
                    <Badge key={variable} variant="outline" className="font-mono text-xs">
                      {`{{${variable}}}`}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-4">
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  <X className="mr-2 h-4 w-4" />
                  Cancel
                </Button>
                <Button onClick={handleSave}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Template
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Preview Dialog */}
      <Dialog open={isPreview} onOpenChange={setIsPreview}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>SMS Preview: {selectedTemplate?.name}</DialogTitle>
          </DialogHeader>
          {selectedTemplate && (
            <div className="space-y-4">
              <div className="border rounded-lg p-4 bg-muted/50">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>From: Dhanvi Silks</span>
                    <span>{selectedTemplate.charCount} chars</span>
                  </div>
                  <div className="border-t pt-3">
                    <p className="text-sm whitespace-pre-wrap">{selectedTemplate.message}</p>
                  </div>
                  <div className="border-t pt-2 text-xs text-muted-foreground">
                    SMS Count: {getSMSCount(selectedTemplate.charCount)}
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <Button variant="outline" onClick={() => setIsPreview(false)}>
                  Close Preview
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}