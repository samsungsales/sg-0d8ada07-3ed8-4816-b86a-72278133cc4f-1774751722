-- Create payment gateways table
CREATE TABLE payment_gateways (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  provider TEXT NOT NULL CHECK (provider IN ('razorpay', 'stripe', 'payu', 'phonepe', 'paytm')),
  api_key TEXT,
  api_secret TEXT,
  merchant_id TEXT,
  webhook_secret TEXT,
  webhook_url TEXT,
  is_test_mode BOOLEAN DEFAULT true,
  is_active BOOLEAN DEFAULT false,
  supported_methods TEXT[] DEFAULT '{}',
  config JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE payment_gateways ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Anyone can view active gateways" ON payment_gateways FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage payment gateways" ON payment_gateways FOR ALL USING (auth.uid() IS NOT NULL);

-- Create indexes
CREATE INDEX idx_payment_gateways_provider ON payment_gateways(provider);
CREATE INDEX idx_payment_gateways_active ON payment_gateways(is_active) WHERE is_active = true;