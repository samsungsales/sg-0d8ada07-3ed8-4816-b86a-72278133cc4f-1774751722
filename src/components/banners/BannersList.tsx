import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Eye, EyeOff, MoveUp, MoveDown } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import Image from "next/image";

const banners = [
  {
    id: 1,
    title: "Summer Sale 2026",
    description: "Up to 50% off on silk sarees",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200&h=400&fit=crop",
    link: "/products?category=sarees",
    position: "home_hero",
    isActive: true,
    order: 1,
    startDate: "2026-06-01",
    endDate: "2026-06-30",
  },
  {
    id: 2,
    title: "Wedding Collection",
    description: "Exclusive bridal silk collection",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1200&h=400&fit=crop",
    link: "/products?category=lehengas",
    position: "home_hero",
    isActive: true,
    order: 2,
    startDate: "2026-03-01",
    endDate: "2026-12-31",
  },
  {
    id: 3,
    title: "Festival Special",
    description: "Traditional silk kurtas and dupattas",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1200&h=400&fit=crop",
    link: "/products?category=kurtas",
    position: "category_page",
    isActive: false,
    order: 3,
    startDate: "2026-10-01",
    endDate: "2026-11-15",
  },
];

const positionLabels = {
  home_hero: "Home Hero",
  home_secondary: "Home Secondary",
  category_page: "Category Page",
  product_page: "Product Page",
};

export function BannersList() {
  return (
    <div className="space-y-6">
      {banners.map((banner) => (
        <Card key={banner.id} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 relative h-48 lg:h-full bg-gray-100 dark:bg-gray-800">
              <Image
                src={banner.image}
                alt={banner.title}
                fill
                className="object-cover"
              />
              <div className="absolute top-3 left-3">
                <Badge className={banner.isActive ? "bg-emerald-500" : "bg-gray-500"}>
                  {banner.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>
            </div>

            <CardContent className="lg:col-span-2 p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {banner.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{banner.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={banner.isActive} />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {banner.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Position:</span>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {positionLabels[banner.position as keyof typeof positionLabels]}
                  </p>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Link:</span>
                  <p className="font-medium text-gray-900 dark:text-white truncate">
                    {banner.link}
                  </p>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Start Date:</span>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {new Date(banner.startDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">End Date:</span>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {new Date(banner.endDate).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <MoveUp className="h-4 w-4 mr-1" />
                    Up
                  </Button>
                  <Button size="sm" variant="outline">
                    <MoveDown className="h-4 w-4 mr-1" />
                    Down
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4 mr-1" />
                    Preview
                  </Button>
                  <Button size="sm" variant="outline">
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" className="text-rose-600 hover:text-rose-700">
                    <Trash2 className="h-4 w-4 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </div>
        </Card>
      ))}
    </div>
  );
}