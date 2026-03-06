import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

interface DeliveryPartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DeliveryPartnerModal({ isOpen, onClose }: DeliveryPartnerModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Delivery Partner</DialogTitle>
        </DialogHeader>

        <form className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="partner-name">Partner Name</Label>
              <Input id="partner-name" placeholder="Enter partner name" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="partner-type">Service Type</Label>
                <Select>
                  <SelectTrigger id="partner-type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="express">Express</SelectItem>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="economy">Economy</SelectItem>
                    <SelectItem value="hyperlocal">Hyperlocal</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="partner-coverage">Coverage</Label>
                <Select>
                  <SelectTrigger id="partner-coverage">
                    <SelectValue placeholder="Select coverage" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pan-india">Pan India</SelectItem>
                    <SelectItem value="metro">Metro Cities</SelectItem>
                    <SelectItem value="select">Select Cities</SelectItem>
                    <SelectItem value="regional">Regional</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="delivery-time">Delivery Time</Label>
                <Input id="delivery-time" placeholder="e.g., 2-3 days" />
              </div>

              <div>
                <Label htmlFor="avg-cost">Average Cost (₹)</Label>
                <Input id="avg-cost" type="number" placeholder="85" />
              </div>
            </div>

            <div>
              <Label htmlFor="api-endpoint">API Endpoint</Label>
              <Input id="api-endpoint" placeholder="https://api.partner.com/v1" />
            </div>

            <div>
              <Label htmlFor="api-key">API Key</Label>
              <Input id="api-key" type="password" placeholder="Enter API key" />
            </div>

            <div>
              <Label htmlFor="features">Features (comma-separated)</Label>
              <Textarea 
                id="features" 
                placeholder="Real-time tracking, Cash on Delivery, Insurance"
                rows={3}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
              <div>
                <Label htmlFor="active-status">Active Status</Label>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Enable this partner for order fulfillment
                </p>
              </div>
              <Switch id="active-status" />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              type="submit"
              className="bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700"
            >
              Add Partner
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}