import { supabase } from "@/integrations/supabase/client";

export const paymentGatewaysService = {
  async getPaymentGateways() {
    return await supabase.from("payment_gateways").select("*");
  }
};