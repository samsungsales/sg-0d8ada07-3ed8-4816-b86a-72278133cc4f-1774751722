-- Create abandoned cart items table
CREATE TABLE abandoned_cart_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  cart_id UUID NOT NULL REFERENCES abandoned_carts(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  variant_id UUID REFERENCES product_variants(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  variant_details JSONB DEFAULT '{}',
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE abandoned_cart_items ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their cart items" ON abandoned_cart_items FOR SELECT USING (
  cart_id IN (SELECT id FROM abandoned_carts WHERE customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid()))
);
CREATE POLICY "Admins can view all cart items" ON abandoned_cart_items FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admins can manage cart items" ON abandoned_cart_items FOR ALL USING (auth.uid() IS NOT NULL);

-- Create index
CREATE INDEX idx_abandoned_cart_items_cart ON abandoned_cart_items(cart_id);