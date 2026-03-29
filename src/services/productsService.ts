import { supabase } from "@/integrations/supabase/client";

export const productsService = {
  async getProducts() {
    return await supabase.from("products").select("*, product_variants(*)");
  }
};