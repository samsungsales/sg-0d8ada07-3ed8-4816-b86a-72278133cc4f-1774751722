import { supabase } from "@/integrations/supabase/client";

export const couponsService = {
  async getCoupons() {
    return await supabase.from("coupons").select("*");
  }
};