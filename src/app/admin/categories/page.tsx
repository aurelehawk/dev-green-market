import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ListOrdered } from "lucide-react";

export default function AdminCategoriesPage() {
  return (
    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
      <div className="flex flex-col items-center gap-1 text-center">
        <ListOrdered className="h-12 w-12 text-muted-foreground" />
        <h3 className="text-2xl font-bold tracking-tight">
          Category Management
        </h3>
        <p className="text-sm text-muted-foreground">
          This section is under construction. Come back soon!
        </p>
      </div>
    </div>
  );
}
