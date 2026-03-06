import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Eye } from "lucide-react";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Banarasi Silk Saree",
    category: "Sarees",
    price: 8450,
    stock: 12,
    variants: [
      { color: "Red", sizes: ["Free Size"], stock: 5 },
      { color: "Blue", sizes: ["Free Size"], stock: 4 },
      { color: "Green", sizes: ["Free Size"], stock: 3 },
    ],
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&h=400&fit=crop",
    status: "active",
  },
  {
    id: 2,
    name: "Kanjivaram Silk Saree",
    category: "Sarees",
    price: 12300,
    stock: 8,
    variants: [
      { color: "Gold", sizes: ["Free Size"], stock: 4 },
      { color: "Maroon", sizes: ["Free Size"], stock: 4 },
    ],
    image: "https://images.unsplash.com/photo-1583391733981-5de8e7157796?w=300&h=400&fit=crop",
    status: "active",
  },
  {
    id: 3,
    name: "Silk Kurta Set",
    category: "Kurtas",
    price: 3200,
    stock: 20,
    variants: [
      { color: "White", sizes: ["S", "M", "L", "XL"], stock: 8 },
      { color: "Cream", sizes: ["S", "M", "L", "XL"], stock: 7 },
      { color: "Pink", sizes: ["S", "M", "L", "XL"], stock: 5 },
    ],
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=300&h=400&fit=crop",
    status: "active",
  },
  {
    id: 4,
    name: "Designer Silk Lehenga",
    category: "Lehengas",
    price: 18500,
    stock: 5,
    variants: [
      { color: "Purple", sizes: ["S", "M", "L"], stock: 2 },
      { color: "Pink", sizes: ["S", "M", "L"], stock: 3 },
    ],
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=400&fit=crop",
    status: "low_stock",
  },
];

export function ProductsList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <Card key={product.id} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
          <div className="relative h-64 overflow-hidden bg-gray-100 dark:bg-gray-800">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute top-3 right-3">
              <Badge className={product.status === "low_stock" ? "bg-rose-500" : "bg-emerald-500"}>
                {product.status === "low_stock" ? "Low Stock" : "In Stock"}
              </Badge>
            </div>
          </div>
          
          <CardContent className="p-4 space-y-3">
            <div>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white line-clamp-1">
                {product.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{product.category}</p>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                ₹{product.price.toLocaleString()}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Stock: <span className="font-semibold">{product.stock}</span>
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-gray-700 dark:text-gray-300">Variants:</p>
              <div className="flex flex-wrap gap-1">
                {product.variants.map((variant, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    {variant.color}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button size="sm" variant="outline" className="flex-1">
                <Eye className="h-4 w-4 mr-1" />
                View
              </Button>
              <Button size="sm" variant="outline">
                <Edit className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="outline" className="text-rose-600 hover:text-rose-700">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}