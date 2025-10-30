import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Power } from "lucide-react";

interface PumpControlProps {
  isPumpOn: boolean;
  onToggle: (value: boolean) => void;
  disabled?: boolean;
}

export const PumpControl = ({ isPumpOn, onToggle, disabled }: PumpControlProps) => {

  return (
    <Card className="p-6 shadow-card bg-card/80 backdrop-blur-sm border-border/50">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div
            className={`p-3 rounded-xl transition-all duration-300 ${
              isPumpOn
                ? "bg-water-safe/20 text-water-safe"
                : "bg-muted text-muted-foreground"
            }`}
          >
            <Power className={`w-6 h-6 ${isPumpOn ? "animate-pulse" : ""}`} />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Water Pump</h3>
            <p className="text-sm text-muted-foreground">
              Status: {isPumpOn ? "Running" : "Off"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-muted-foreground">
            {isPumpOn ? "ON" : "OFF"}
          </span>
          <Switch
            checked={isPumpOn}
            onCheckedChange={onToggle}
            disabled={disabled}
            className="data-[state=checked]:bg-water-safe"
          />
        </div>
      </div>
      {isPumpOn && (
        <div className="mt-4 p-3 bg-water-safe/10 rounded-lg border border-water-safe/20">
          <p className="text-sm text-water-safe flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-water-safe rounded-full animate-pulse" />
            Pump is actively running
          </p>
        </div>
      )}
    </Card>
  );
};
