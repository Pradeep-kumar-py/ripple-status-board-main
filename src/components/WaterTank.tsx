import { useEffect, useState } from "react";

interface WaterTankProps {
  level: number; // 0-100
}

export const WaterTank = ({ level }: WaterTankProps) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 600);
    return () => clearTimeout(timer);
  }, [level]);

  const getColor = () => {
    if (level >= 70) return "hsl(var(--water-safe))";
    if (level >= 30) return "hsl(var(--water-warning))";
    return "hsl(var(--water-critical))";
  };

  const getStatusLabel = () => {
    if (level >= 70) return "Safe";
    if (level >= 30) return "Medium";
    return "Critical";
  };

  return (
    <div className="relative w-full max-w-xs mx-auto">
      {/* Tank Container */}
      <div className="relative h-96 w-48 mx-auto border-4 border-muted rounded-3xl overflow-hidden bg-card/50 backdrop-blur-sm shadow-card">
        {/* Measurement Lines */}
        <div className="absolute inset-0 pointer-events-none">
          {[25, 50, 75].map((mark) => (
            <div
              key={mark}
              className="absolute w-full border-t border-muted-foreground/20"
              style={{ top: `${100 - mark}%` }}
            >
              <span className="absolute -left-12 -top-2 text-xs text-muted-foreground">
                {mark}%
              </span>
            </div>
          ))}
        </div>

        {/* Water Fill */}
        <div
          className="absolute bottom-0 w-full transition-all duration-700 ease-out"
          style={{
            height: `${level}%`,
            background: `linear-gradient(180deg, ${getColor()} 0%, ${getColor()}dd 100%)`,
            transform: isAnimating ? "scale(1.02)" : "scale(1)",
          }}
        >
          {/* Wave Effect */}
          <div
            className="absolute top-0 w-full h-4 water-wave opacity-60"
            style={{
              background: `radial-gradient(ellipse at center, ${getColor()}88 0%, transparent 70%)`,
            }}
          />
          <div
            className="absolute top-1 w-full h-4 water-wave opacity-40"
            style={{
              background: `radial-gradient(ellipse at center, ${getColor()}66 0%, transparent 70%)`,
              animationDelay: "0.5s",
            }}
          />
        </div>

        {/* Level Percentage Display */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-card/80 backdrop-blur-md rounded-2xl px-6 py-4 shadow-elevated">
            <div className="text-5xl font-bold" style={{ color: getColor() }}>
              {level}%
            </div>
            <div className="text-sm text-muted-foreground text-center mt-1">
              {getStatusLabel()}
            </div>
          </div>
        </div>
      </div>

      {/* Status Indicator Light */}
      <div className="flex items-center justify-center mt-6 gap-3">
        <div
          className="w-4 h-4 rounded-full pulse-glow shadow-lg"
          style={{
            backgroundColor: getColor(),
            boxShadow: `0 0 20px ${getColor()}`,
          }}
        />
        <span className="text-sm font-medium" style={{ color: getColor() }}>
          Water Level {getStatusLabel()}
        </span>
      </div>
    </div>
  );
};
