import { supabase } from "@/integrations/supabase/client";

export const abandonedCartsService = {
  async getAbandonedCarts() {
    return await supabase.from("abandoned_carts").select("*, abandoned_cart_items(*)");
  }
};