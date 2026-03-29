-- Create notification settings table
CREATE TABLE notification_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  smtp_host TEXT,
  smtp_port INTEGER,
  smtp_username TEXT,
  smtp_password TEXT,
  smtp_from_email TEXT,
  smtp_from_name TEXT DEFAULT 'Dhanvi Silks',
  sms_provider TEXT CHECK (sms_provider IN ('twilio', 'msg91', 'aws_sns', 'vonage')),
  sms_api_key TEXT,
  sms_api_secret TEXT,
  sms_sender_id TEXT,
  enable_order_confirmation BOOLEAN DEFAULT true,
  enable_order_shipped BOOLEAN DEFAULT true,
  enable_order_delivered BOOLEAN DEFAULT true,
  enable_payment_success BOOLEAN DEFAULT true,
  enable_abandoned_cart BOOLEAN DEFAULT true,
  enable_low_stock_alert BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE notification_settings ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Admins can view notification settings" ON notification_settings FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admins can manage notification settings" ON notification_settings FOR ALL USING (auth.uid() IS NOT NULL);

-- Insert default settings
INSERT INTO notification_settings (id) VALUES (uuid_generate_v4());