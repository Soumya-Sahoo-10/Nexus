import { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SectionCardProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}

export default function SectionCard({
  title,
  icon,
  children,
}: SectionCardProps) {
  return (
    <Card className="rounded-2xl border shadow-sm transition-all duration-300 hover:shadow-lg">
      <CardHeader className="flex flex-row items-center gap-3">
        {icon}

        <CardTitle>{title}</CardTitle>
      </CardHeader>

      <CardContent>{children}</CardContent>
    </Card>
  );
}
