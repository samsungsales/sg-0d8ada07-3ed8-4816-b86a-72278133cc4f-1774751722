import { supabase } from "@/integrations/supabase/client";

export const ordersService = {
  async getOrders() {
    return await supabase.from("orders").select("*, order_items(*), customers(*)");
  }
};