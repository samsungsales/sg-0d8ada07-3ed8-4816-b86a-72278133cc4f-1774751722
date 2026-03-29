import { supabase } from "@/integrations/supabase/client";

export const customersService = {
  async getCustomers() {
    return await supabase.from("customers").select("*");
  }
};