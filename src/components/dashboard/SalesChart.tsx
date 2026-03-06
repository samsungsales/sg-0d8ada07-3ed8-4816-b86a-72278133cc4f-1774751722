import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SalesChart() {
  const data = [
    { day: "Mon", sales: 65 },
    { day: "Tue", sales: 80 },
    { day: "Wed", sales: 75 },
    { day: "Thu", sales: 90 },
    { day: "Fri", sales: 85 },
    { day: "Sat", sales: 95 },
    { day: "Sun", sales: 70 },
  ];

  const maxSales = Math.max(...data.map(d => d.sales));

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle>Sales Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between h-64 gap-3">
          {data.map((item) => (
            <div key={item.day} className="flex flex-col items-center flex-1 gap-2">
              <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-t-lg overflow-hidden relative">
                <div
                  className="bg-gradient-to-t from-amber-500 to-rose-500 rounded-t-lg transition-all duration-500 hover:from-amber-600 hover:to-rose-600"
                  style={{ height: `${(item.sales / maxSales) * 200}px` }}
                />
              </div>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {item.day}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}