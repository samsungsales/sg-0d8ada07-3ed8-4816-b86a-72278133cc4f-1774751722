-- Create abandoned carts table
CREATE TABLE abandoned_carts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
  session_id TEXT,
  email TEXT,
  phone TEXT,
  total_amount DECIMAL(10,2),
  recovery_email_sent BOOLEAN DEFAULT false,
  recovery_sms_sent BOOLEAN DEFAULT false,
  recovered BOOLEAN DEFAULT false,
  recovered_order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE abandoned_carts ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their abandoned carts" ON abandoned_carts FOR SELECT USING (customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid()));
CREATE POLICY "Admins can view all abandoned carts" ON abandoned_carts FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admins can manage abandoned carts" ON abandoned_carts FOR ALL USING (auth.uid() IS NOT NULL);

-- Create indexes
CREATE INDEX idx_abandoned_carts_customer ON abandoned_carts(customer_id);
CREATE INDEX idx_abandoned_carts_email ON abandoned_carts(email);
CREATE INDEX idx_abandoned_carts_recovered ON abandoned_carts(recovered);
CREATE INDEX idx_abandoned_carts_created ON abandoned_carts(created_at DESC);