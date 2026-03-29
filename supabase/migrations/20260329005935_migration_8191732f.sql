-- Create payments table
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  transaction_id TEXT UNIQUE,
  payment_gateway TEXT NOT NULL CHECK (payment_gateway IN ('razorpay', 'stripe', 'payu', 'phonepe', 'paytm', 'cod')),
  payment_method TEXT CHECK (payment_method IN ('card', 'upi', 'netbanking', 'wallet', 'cod')),
  amount DECIMAL(10,2) NOT NULL,
  currency TEXT DEFAULT 'INR',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'success', 'failed', 'refunded')),
  gateway_response JSONB DEFAULT '{}',
  refund_amount DECIMAL(10,2) DEFAULT 0,
  refunded_at TIMESTAMP WITH TIME ZONE,
  paid_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their payments" ON payments FOR SELECT USING (
  order_id IN (SELECT id FROM orders WHERE customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid()))
);
CREATE POLICY "Admins can view all payments" ON payments FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admins can manage payments" ON payments FOR ALL USING (auth.uid() IS NOT NULL);

-- Create indexes
CREATE INDEX idx_payments_order ON payments(order_id);
CREATE INDEX idx_payments_transaction ON payments(transaction_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_gateway ON payments(payment_gateway);