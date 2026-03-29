import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Mail, Edit, Eye, Save, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  trigger: string;
  variables: string[];
}

export function EmailTemplates() {
  const [templates, setTemplates] = useState<EmailTemplate[]>([
    {
      id: "1",
      name: "Order Confirmation",
      subject: "Order Confirmed - {{order_id}}",
      body: `Dear {{customer_name}},

Thank you for your order at Dhanvi Silks!

Order ID: {{order_id}}
Order Date: {{order_date}}
Total Amount: {{total_amount}}

Items:
{{order_items}}

Delivery Address:
{{delivery_address}}

We will send you a shipping confirmation once your order is dispatched.

Thank you for shopping with us!

Best regards,
Dhanvi Silks Team`,
      trigger: "Order Placed",
      variables: ["customer_name", "order_id", "order_date", "total_amount", "order_items", "delivery_address"],
    },
    {
      id: "2",
      name: "Order Shipped",
      subject: "Your Order Has Been Shipped - {{order_id}}",
      body: `Dear {{customer_name}},

Great news! Your order has been shipped.

Order ID: {{order_id}}
Tracking Number: {{tracking_number}}
Carrier: {{carrier_name}}
Expected Delivery: {{delivery_date}}

Track your order: {{tracking_url}}

Thank you for choosing Dhanvi Silks!

Best regards,
Dhanvi Silks Team`,
      trigger: "Order Shipped",
      variables: ["customer_name", "order_id", "tracking_number", "carrier_name", "delivery_date", "tracking_url"],
    },
    {
      id: "3",
      name: "Payment Receipt",
      subject: "Payment Confirmation - {{payment_id}}",
      body: `Dear {{customer_name}},

We have received your payment successfully.

Payment ID: {{payment_id}}
Order ID: {{order_id}}
Amount Paid: {{amount}}
Payment Method: {{payment_method}}
Payment Date: {{payment_date}}

Thank you for your payment!

Best regards,
Dhanvi Silks Team`,
      trigger: "Payment Received",
      variables: ["customer_name", "payment_id", "order_id", "amount", "payment_method", "payment_date"],
    },
    {
      id: "4",
      name: "Abandoned Cart",
      subject: "You Left Something Behind - Complete Your Purchase",
      body: `Dear {{customer_name}},

We noticed you left some beautiful items in your cart!

Cart Items:
{{cart_items}}
Total Value: {{cart_total}}

Complete your purchase now and enjoy:
- Free shipping on orders above ₹2000
- Easy returns within 7 days
- Secure payment options

{{checkout_url}}

This cart will be saved for 7 days.

Best regards,
Dhanvi Silks Team`,
      trigger: "Cart Abandoned",
      variables: ["customer_name", "cart_items", "cart_total", "checkout_url"],
    },
  ]);

  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isPreview, setIsPreview] = useState(false);

  const handleEdit = (template: EmailTemplate) => {
    setSelectedTemplate(template);
    setIsEditing(true);
  };

  const handlePreview = (template: EmailTemplate) => {
    setSelectedTemplate(template);
    setIsPreview(true);
  };

  const handleSave = () => {
    if (selectedTemplate) {
      setTemplates(templates.map(t => t.id === selectedTemplate.id ? selectedTemplate : t));
      setIsEditing(false);
      setSelectedTemplate(null);
    }
  };

  return (
    <>
      <div className="grid gap-6">
        {templates.map((template) => (
          <Card key={template.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Mail className="h-5 w-5 text-primary" />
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
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Subject Line:</p>
                  <p className="text-sm">{template.subject}</p>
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
        ))}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Email Template</DialogTitle>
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
                <Label htmlFor="template-subject">Subject Line</Label>
                <Input
                  id="template-subject"
                  value={selectedTemplate.subject}
                  onChange={(e) => setSelectedTemplate({ ...selectedTemplate, subject: e.target.value })}
                  placeholder="Use {{variable_name}} for dynamic content"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="template-body">Email Body</Label>
                <Textarea
                  id="template-body"
                  value={selectedTemplate.body}
                  onChange={(e) => setSelectedTemplate({ ...selectedTemplate, body: e.target.value })}
                  rows={15}
                  className="font-mono text-sm"
                  placeholder="Use {{variable_name}} for dynamic content"
                />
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
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Email Preview: {selectedTemplate?.name}</DialogTitle>
          </DialogHeader>
          {selectedTemplate && (
            <div className="space-y-4">
              <div className="border rounded-lg p-4 bg-muted/50">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Subject:</p>
                    <p className="font-semibold">{selectedTemplate.subject}</p>
                  </div>
                  <div className="border-t pt-3">
                    <p className="whitespace-pre-wrap">{selectedTemplate.body}</p>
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