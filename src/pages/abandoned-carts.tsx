import { SEO } from "@/components/SEO";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { AbandonedCartsList } from "@/components/abandoned-carts/AbandonedCartsList";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AbandonedCartsPage() {
  return (
    <>
      <SEO 
        title="Abandoned Carts - Dhanvi Silks Admin"
        description="Recover abandoned shopping carts"
      />
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Abandoned Carts</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Recover lost sales by reaching out to customers</p>
            </div>
            <Button className="bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700">
              <Send className="h-5 w-5 mr-2" />
              Send Bulk Reminders
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="Search by customer name or email..." 
                className="pl-10"
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Time Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="24h">Last 24 Hours</SelectItem>
                <SelectItem value="7d">Last 7 Days</SelectItem>
                <SelectItem value="30d">Last 30 Days</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Carts</SelectItem>
                <SelectItem value="no_reminder">No Reminder Sent</SelectItem>
                <SelectItem value="reminded">Reminder Sent</SelectItem>
                <SelectItem value="recovered">Recovered</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <AbandonedCartsList />
        </div>
      </DashboardLayout>
    </>
  );
}