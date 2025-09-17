import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type StatsCardProps = {
  title: string;
  value: string;
  icon: ReactNode;
  footer?: string;
  className?: string;
  valueClassName?: string;
  contentClassName?: string;
};

export function StatsCard({ title, value, icon, footer, className, valueClassName, contentClassName }: StatsCardProps) {
  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium underline text-glow">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent className={contentClassName}>
        <div className={cn("text-2xl font-bold", valueClassName)}>{value}</div>
        {footer && (
          <p className="text-xs text-muted-foreground">{footer}</p>
        )}
      </CardContent>
    </Card>
  );
}
