import { supabase } from "@/integrations/supabase/client";

export const settingsService = {
  async getSettings() {
    return await supabase.from("notification_settings").select("*").single();
  }
};