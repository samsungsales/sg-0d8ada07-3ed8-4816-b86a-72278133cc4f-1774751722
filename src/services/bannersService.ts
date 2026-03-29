import { supabase } from "@/integrations/supabase/client";

export const bannersService = {
  async getBanners() {
    return await supabase.from("banners").select("*");
  }
};