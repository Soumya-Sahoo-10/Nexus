import { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description: string;
  icon?: ReactNode;
}

export default function PageHeader({
  title,
  description,
  icon,
}: PageHeaderProps) {
  return (
    <div className="mb-8 flex items-center justify-between">
      <div>
        <div className="flex items-center gap-3">
          {icon}

          <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
        </div>

        <p className="mt-2 text-base text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
