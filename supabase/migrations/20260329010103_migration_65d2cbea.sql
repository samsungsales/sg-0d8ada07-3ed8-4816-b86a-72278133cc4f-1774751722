-- Create delivery partners table
CREATE TABLE delivery_partners (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  code TEXT UNIQUE NOT NULL,
  contact_person TEXT,
  email TEXT,
  phone TEXT,
  api_key TEXT,
  api_secret TEXT,
  webhook_url TEXT,
  tracking_url_template TEXT,
  is_active BOOLEAN DEFAULT true,
  service_areas TEXT[] DEFAULT '{}',
  pricing_config JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE delivery_partners ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Admins can view delivery partners" ON delivery_partners FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admins can manage delivery partners" ON delivery_partners FOR ALL USING (auth.uid() IS NOT NULL);

-- Create indexes
CREATE INDEX idx_delivery_partners_code ON delivery_partners(code);
CREATE INDEX idx_delivery_partners_active ON delivery_partners(is_active) WHERE is_active = true;