import { supabase } from "@/integrations/supabase/client";

export const deliveryPartnersService = {
  async getDeliveryPartners() {
    return await supabase.from("delivery_partners").select("*");
  }
};