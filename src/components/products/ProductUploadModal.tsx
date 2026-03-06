import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, X, Upload, Image as ImageIcon } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

interface ProductUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ColorVariant {
  id: string;
  color: string;
  sizes: string[];
  stock: Record<string, number>;
  images: string[];
}

const availableSizes = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];
const categories = ["Sarees", "Kurtas", "Lehengas", "Dupattas", "Fabrics", "Accessories"];

export function ProductUploadModal({ isOpen, onClose }: ProductUploadModalProps) {
  const [variants, setVariants] = useState<ColorVariant[]>([
    { id: "1", color: "", sizes: [], stock: {}, images: [] }
  ]);

  const addVariant = () => {
    setVariants([...variants, { 
      id: Date.now().toString(), 
      color: "", 
      sizes: [], 
      stock: {}, 
      images: [] 
    }]);
  };

  const removeVariant = (id: string) => {
    setVariants(variants.filter(v => v.id !== id));
  };

  const toggleSize = (variantId: string, size: string) => {
    setVariants(variants.map(v => {
      if (v.id === variantId) {
        const sizes = v.sizes.includes(size)
          ? v.sizes.filter(s => s !== size)
          : [...v.sizes, size];
        return { ...v, sizes };
      }
      return v;
    }));
  };

  const updateStock = (variantId: string, size: string, value: string) => {
    setVariants(variants.map(v => {
      if (v.id === variantId) {
        return { ...v, stock: { ...v.stock, [size]: parseInt(value) || 0 } };
      }
      return v;
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Add New Product</DialogTitle>
        </DialogHeader>

        <form className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Basic Information</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Product Name *</Label>
                <Input id="name" placeholder="e.g., Banarasi Silk Saree" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat.toLowerCase()}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea 
                id="description" 
                placeholder="Describe your product..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Price (₹) *</Label>
                <Input id="price" type="number" placeholder="0" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="discount">Discount (%)</Label>
                <Input id="discount" type="number" placeholder="0" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sku">SKU</Label>
                <Input id="sku" placeholder="PROD-001" />
              </div>
            </div>
          </div>

          {/* Main Product Images */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Main Product Images</h3>
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center hover:border-amber-500 transition-colors cursor-pointer">
              <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-gray-500">PNG, JPG up to 5MB</p>
            </div>
          </div>

          {/* Color Variants */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Color Variants & Sizes</h3>
              <Button type="button" onClick={addVariant} size="sm" variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Add Variant
              </Button>
            </div>

            {variants.map((variant, index) => (
              <div key={variant.id} className="border border-gray-200 dark:border-gray-800 rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-gray-900 dark:text-white">Variant {index + 1}</h4>
                  {variants.length > 1 && (
                    <Button 
                      type="button"
                      onClick={() => removeVariant(variant.id)}
                      size="sm"
                      variant="ghost"
                      className="text-rose-600"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Color Name *</Label>
                  <Input 
                    placeholder="e.g., Royal Blue, Crimson Red"
                    value={variant.color}
                    onChange={(e) => {
                      setVariants(variants.map(v => 
                        v.id === variant.id ? { ...v, color: e.target.value } : v
                      ));
                    }}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Available Sizes *</Label>
                  <div className="flex flex-wrap gap-2">
                    {availableSizes.map(size => (
                      <Badge
                        key={size}
                        variant={variant.sizes.includes(size) ? "default" : "outline"}
                        className="cursor-pointer hover:scale-105 transition-transform"
                        onClick={() => toggleSize(variant.id, size)}
                      >
                        {size}
                      </Badge>
                    ))}
                  </div>
                </div>

                {variant.sizes.length > 0 && (
                  <div className="space-y-2">
                    <Label>Stock per Size</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {variant.sizes.map(size => (
                        <div key={size} className="space-y-1">
                          <Label className="text-xs">{size}</Label>
                          <Input 
                            type="number" 
                            placeholder="0"
                            value={variant.stock[size] || ""}
                            onChange={(e) => updateStock(variant.id, size, e.target.value)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Variant Images</Label>
                  <div className="border border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-4 text-center hover:border-amber-500 transition-colors cursor-pointer">
                    <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-xs text-gray-600 dark:text-gray-400">Upload {variant.color || "variant"} images</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              type="submit"
              className="bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700"
            >
              Create Product
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}