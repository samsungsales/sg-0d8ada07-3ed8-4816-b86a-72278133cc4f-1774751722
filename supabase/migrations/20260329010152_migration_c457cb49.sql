-- Create email templates table
CREATE TABLE email_templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  template_type TEXT NOT NULL CHECK (template_type IN ('order_confirmation', 'order_shipped', 'payment_receipt', 'abandoned_cart')),
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  variables TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE email_templates ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Admins can view email templates" ON email_templates FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admins can manage email templates" ON email_templates FOR ALL USING (auth.uid() IS NOT NULL);

-- Insert default templates
INSERT INTO email_templates (template_type, name, subject, body, variables) VALUES
('order_confirmation', 'Order Confirmation', 'Your Dhanvi Silks Order #{{order_number}} is Confirmed', '<h2>Thank you for your order!</h2><p>Dear {{customer_name}},</p><p>We are pleased to confirm your order #{{order_number}}.</p><p><strong>Order Details:</strong></p><p>{{order_items}}</p><p><strong>Total: ₹{{total_amount}}</strong></p><p>We will notify you once your order is shipped.</p><p>Best regards,<br>Dhanvi Silks</p>', ARRAY['customer_name', 'order_number', 'order_items', 'total_amount']),
('order_shipped', 'Order Shipped', 'Your Dhanvi Silks Order #{{order_number}} has been Shipped', '<h2>Your order is on the way!</h2><p>Dear {{customer_name}},</p><p>Good news! Your order #{{order_number}} has been shipped.</p><p><strong>Tracking Details:</strong></p><p>Tracking Number: {{tracking_number}}<br>Carrier: {{carrier}}</p><p>Track your order: {{tracking_url}}</p><p>Best regards,<br>Dhanvi Silks</p>', ARRAY['customer_name', 'order_number', 'tracking_number', 'carrier', 'tracking_url']),
('payment_receipt', 'Payment Receipt', 'Payment Receipt for Order #{{order_number}}', '<h2>Payment Received</h2><p>Dear {{customer_name}},</p><p>We have received your payment of ₹{{amount}} for order #{{order_number}}.</p><p><strong>Payment Details:</strong></p><p>Transaction ID: {{transaction_id}}<br>Payment Method: {{payment_method}}<br>Status: {{status}}</p><p>Thank you for shopping with us!</p><p>Best regards,<br>Dhanvi Silks</p>', ARRAY['customer_name', 'order_number', 'amount', 'transaction_id', 'payment_method', 'status']),
('abandoned_cart', 'Abandoned Cart Reminder', 'Complete your Dhanvi Silks purchase', '<h2>You left something behind!</h2><p>Dear {{customer_name}},</p><p>We noticed you left some beautiful items in your cart.</p><p>{{cart_items}}</p><p><strong>Total: ₹{{total_amount}}</strong></p><p><a href="{{checkout_url}}">Complete your purchase now</a></p><p>Best regards,<br>Dhanvi Silks</p>', ARRAY['customer_name', 'cart_items', 'total_amount', 'checkout_url']);