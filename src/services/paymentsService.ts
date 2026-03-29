import { supabase } from "@/integrations/supabase/client";

export const paymentsService = {
  async getPayments() {
    return await supabase.from("payments").select("*, orders(*)");
  }
};