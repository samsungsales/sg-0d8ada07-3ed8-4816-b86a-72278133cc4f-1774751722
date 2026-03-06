import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Upload, Image as ImageIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface BannerUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const positions = [
  { value: "home_hero", label: "Home Hero" },
  { value: "home_secondary", label: "Home Secondary" },
  { value: "category_page", label: "Category Page" },
  { value: "product_page", label: "Product Page" },
];

export function BannerUploadModal({ isOpen, onClose }: BannerUploadModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Add New Banner</DialogTitle>
        </DialogHeader>

        <form className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Banner Information</h3>
            
            <div className="space-y-2">
              <Label htmlFor="title">Banner Title *</Label>
              <Input id="title" placeholder="e.g., Summer Sale 2026" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea 
                id="description" 
                placeholder="Brief description of the banner..."
                rows={2}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="link">Link URL *</Label>
                <Input id="link" placeholder="/products?category=sarees" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="position">Position *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select position" />
                  </SelectTrigger>
                  <SelectContent>
                    {positions.map(pos => (
                      <SelectItem key={pos.value} value={pos.value}>
                        {pos.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date *</Label>
                <Input id="startDate" type="date" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endDate">End Date *</Label>
                <Input id="endDate" type="date" />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
              <div>
                <Label className="text-base">Active Status</Label>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Enable to show this banner immediately
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Banner Image</h3>
            <Card>
              <CardContent className="p-6">
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center hover:border-amber-500 transition-colors cursor-pointer">
                  <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-gray-500">
                    Recommended: 1920x600px, PNG or JPG up to 5MB
                  </p>
                </div>
                <div className="mt-4 space-y-2">
                  <Label className="text-sm text-gray-600 dark:text-gray-400">Image Specifications:</Label>
                  <ul className="text-xs text-gray-500 space-y-1 ml-4">
                    <li>• Home Hero: 1920x600px (desktop), 768x400px (mobile)</li>
                    <li>• Category Page: 1200x300px</li>
                    <li>• Product Page: 800x200px</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              type="submit"
              className="bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700"
            >
              Create Banner
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}