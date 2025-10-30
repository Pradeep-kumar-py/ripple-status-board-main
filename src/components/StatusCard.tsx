import { ReactNode } from "react";
import { Card } from "@/components/ui/card";

interface StatusCardProps {
  icon: ReactNode;
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: "up" | "down" | "stable";
}

export const StatusCard = ({ icon, title, value, subtitle, trend }: StatusCardProps) => {
  const getTrendColor = () => {
    if (!trend) return "text-muted-foreground";
    if (trend === "up") return "text-water-safe";
    if (trend === "down") return "text-water-critical";
    return "text-muted-foreground";
  };

  return (
    <Card className="p-6 shadow-card hover:shadow-elevated transition-all duration-300 bg-card/80 backdrop-blur-sm border-border/50">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              {icon}
            </div>
            <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
          </div>
          <div className="text-3xl font-bold text-foreground mb-1">{value}</div>
          {subtitle && (
            <p className={`text-sm ${getTrendColor()} flex items-center gap-1`}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </Card>
  );
};
