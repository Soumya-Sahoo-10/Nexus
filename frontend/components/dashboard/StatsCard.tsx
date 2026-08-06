import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon, TrendingUp } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  trend: string;
  icon: LucideIcon;
}

export default function StatCard({
  title,
  value,
  subtitle,
  trend,
  icon: Icon,
}: StatCardProps) {
  return (
    <Card className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <CardContent className="flex items-center justify-between p-6">
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>

          <h2 className="text-4xl font-bold tracking-tight">{value}</h2>

          <p className="text-sm text-muted-foreground">{subtitle}</p>

          <div className="flex items-center gap-2 text-sm font-medium text-emerald-600">
            <TrendingUp className="h-4 w-4" />
            <span>{trend}</span>
          </div>
        </div>

        <div className="rounded-2xl bg-blue-50 p-4 transition-colors duration-300 group-hover:bg-blue-100">
          <Icon className="h-8 w-8 text-blue-600" />
        </div>
      </CardContent>
    </Card>
  );
}
