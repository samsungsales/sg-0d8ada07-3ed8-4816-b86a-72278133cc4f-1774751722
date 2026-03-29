-- Create SMS templates table
CREATE TABLE sms_templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  template_type TEXT NOT NULL CHECK (template_type IN ('order_confirmation', 'order_shipped', 'order_delivered', 'payment_success', 'abandoned_cart', 'otp')),
  message TEXT NOT NULL,
  variables TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE sms_templates ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Admins can view SMS templates" ON sms_templates FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admins can manage SMS templates" ON sms_templates FOR ALL USING (auth.uid() IS NOT NULL);

-- Insert default SMS templates
INSERT INTO sms_templates (template_type, name, message, variables) VALUES
('order_confirmation', 'Order Confirmation SMS', 'Thank you for your order! Your Dhanvi Silks order #{{order_number}} of ₹{{total_amount}} is confirmed. Track: {{tracking_url}}', ARRAY['order_number', 'total_amount', 'tracking_url']),
('order_shipped', 'Order Shipped SMS', 'Your order #{{order_number}} has been shipped via {{carrier}}. Track: {{tracking_url}}', ARRAY['order_number', 'carrier', 'tracking_url']),
('order_delivered', 'Order Delivered SMS', 'Your order #{{order_number}} has been delivered. Thank you for shopping with Dhanvi Silks!', ARRAY['order_number']),
('payment_success', 'Payment Success SMS', 'Payment of ₹{{amount}} received for order #{{order_number}}. Transaction ID: {{transaction_id}}', ARRAY['amount', 'order_number', 'transaction_id']),
('abandoned_cart', 'Abandoned Cart SMS', 'Complete your Dhanvi Silks purchase! Items worth ₹{{total_amount}} waiting in your cart: {{checkout_url}}', ARRAY['total_amount', 'checkout_url']),
('otp', 'OTP Verification', 'Your Dhanvi Silks verification code is {{otp}}. Valid for 10 minutes.', ARRAY['otp']);