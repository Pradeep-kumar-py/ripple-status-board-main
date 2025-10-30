import { useEffect, useState } from "react";
import { WaterTank } from "@/components/WaterTank";
import { StatusCard } from "@/components/StatusCard";
import { PumpControl } from "@/components/PumpControl";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Droplets, Clock, Activity, TrendingUp } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";

const Index = () => {
  const [waterLevel, setWaterLevel] = useState(75);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [flowRate, setFlowRate] = useState(45);
  const [isPumpOn, setIsPumpOn] = useState(false);
  const [autoMode, setAutoMode] = useState(true);
  const [previousLevel, setPreviousLevel] = useState(75);

  // Pump effect on water level
  useEffect(() => {
    if (!isPumpOn) return;
    
    const pumpInterval = setInterval(() => {
      setWaterLevel((prev) => {
        const newLevel = Math.min(100, prev + 2);
        if (newLevel === 100) {
          setIsPumpOn(false);
          toast({
            title: "Tank Full",
            description: "Water tank has reached maximum capacity. Pump turned off.",
          });
        }
        return newLevel;
      });
      setLastUpdated(new Date());
    }, 1000);

    return () => clearInterval(pumpInterval);
  }, [isPumpOn]);

  // Simulate IoT sensor data updates in auto mode
  useEffect(() => {
    if (!autoMode) return;
    
    const interval = setInterval(() => {
      setWaterLevel((prev) => {
        const change = Math.floor(Math.random() * 11) - 5;
        const newLevel = Math.max(0, Math.min(100, prev + change));
        
        // Alert on critical level
        if (prev >= 30 && newLevel < 30) {
          toast({
            title: "⚠️ Critical Water Level",
            description: "Water level has dropped below 30%",
            variant: "destructive",
          });
        }
        
        return newLevel;
      });

      setFlowRate(Math.floor(Math.random() * 31) + 30);
      setLastUpdated(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, [autoMode]);

  // Track level changes
  useEffect(() => {
    setPreviousLevel(waterLevel);
  }, [waterLevel]);

  const handleManualLevelChange = (value: number[]) => {
    setAutoMode(false);
    setWaterLevel(value[0]);
    setLastUpdated(new Date());
  };

  const handleFillTank = () => {
    setAutoMode(false);
    setWaterLevel(100);
    setLastUpdated(new Date());
    toast({
      title: "Tank Filled",
      description: "Water level set to 100%",
    });
  };

  const handleDrainTank = () => {
    setAutoMode(false);
    setWaterLevel(0);
    setLastUpdated(new Date());
    toast({
      title: "Tank Drained",
      description: "Water level set to 0%",
    });
  };

  const toggleAutoMode = () => {
    setAutoMode(!autoMode);
    toast({
      title: autoMode ? "Manual Mode" : "Auto Mode",
      description: autoMode ? "You can now manually control water levels" : "Simulating IoT sensor data",
    });
  };

  const getStatusColor = () => {
    if (waterLevel >= 70) return "text-water-safe";
    if (waterLevel >= 30) return "text-water-warning";
    return "text-water-critical";
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
              Water Level Monitor
            </h1>
            <p className="text-muted-foreground flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Real-time IoT Sensor Dashboard
            </p>
          </div>
          <ThemeToggle />
        </header>

        {/* Main Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Status Cards */}
          <div className="lg:col-span-1 space-y-4">
            <StatusCard
              icon={<Droplets className="w-5 h-5" />}
              title="Current Level"
              value={`${waterLevel}%`}
              subtitle={
                waterLevel >= 70
                  ? "Normal Operation"
                  : waterLevel >= 30
                  ? "Monitor Closely"
                  : "Refill Needed"
              }
              trend={waterLevel >= 70 ? "stable" : waterLevel >= 30 ? "down" : "down"}
            />

            <StatusCard
              icon={<TrendingUp className="w-5 h-5" />}
              title="Flow Rate"
              value={`${flowRate} L/min`}
              subtitle="Average consumption"
              trend="stable"
            />

            <StatusCard
              icon={<Clock className="w-5 h-5" />}
              title="Last Updated"
              value={formatTime(lastUpdated)}
              subtitle="Auto-refresh every 5s"
            />

            <div className="pt-4">
              <PumpControl isPumpOn={isPumpOn} onToggle={setIsPumpOn} disabled={waterLevel >= 100} />
            </div>

            {/* Interactive Controls */}
            <Card className="p-6 shadow-card bg-card/80 backdrop-blur-sm border-border/50">
              <h3 className="font-semibold text-lg mb-4">Controls</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium">Manual Level</label>
                    <span className="text-xs text-muted-foreground">
                      {autoMode ? "Auto" : "Manual"}
                    </span>
                  </div>
                  <Slider
                    value={[waterLevel]}
                    onValueChange={handleManualLevelChange}
                    max={100}
                    step={1}
                    className="mb-2"
                    disabled={autoMode}
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={handleFillTank}
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    disabled={autoMode}
                  >
                    Fill
                  </Button>
                  <Button
                    onClick={handleDrainTank}
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    disabled={autoMode}
                  >
                    Drain
                  </Button>
                </div>

                <Button
                  onClick={toggleAutoMode}
                  variant={autoMode ? "default" : "secondary"}
                  size="sm"
                  className="w-full"
                >
                  {autoMode ? "Switch to Manual" : "Switch to Auto"}
                </Button>
              </div>
            </Card>
          </div>

          {/* Center/Right Column - Water Tank Visualization */}
          <div className="lg:col-span-2">
            <div className="bg-card/50 backdrop-blur-sm rounded-3xl p-8 shadow-elevated border border-border/50">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-semibold mb-2">Tank Status</h2>
                <p className="text-muted-foreground">
                  Live visualization of water storage
                </p>
              </div>

              <WaterTank level={waterLevel} />

              {/* Additional Info */}
              <div className="mt-12 grid grid-cols-3 gap-4 max-w-md mx-auto">
                <div className="text-center p-4 bg-water-safe/10 rounded-xl border border-water-safe/20">
                  <div className="text-xs text-water-safe mb-1">Safe</div>
                  <div className="text-sm font-semibold text-water-safe">70-100%</div>
                </div>
                <div className="text-center p-4 bg-water-warning/10 rounded-xl border border-water-warning/20">
                  <div className="text-xs text-water-warning mb-1">Medium</div>
                  <div className="text-sm font-semibold text-water-warning">30-69%</div>
                </div>
                <div className="text-center p-4 bg-water-critical/10 rounded-xl border border-water-critical/20">
                  <div className="text-xs text-water-critical mb-1">Critical</div>
                  <div className="text-sm font-semibold text-water-critical">0-29%</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Status Bar */}
        <footer className="mt-8 bg-card/50 backdrop-blur-sm rounded-2xl p-4 shadow-card border border-border/50">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-water-safe rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground">System Online</span>
            </div>
            <div className={`text-sm font-medium ${getStatusColor()}`}>
              Status: {waterLevel >= 70 ? "NORMAL" : waterLevel >= 30 ? "WARNING" : "CRITICAL"}
            </div>
            <div className="text-xs text-muted-foreground">
              Sensor ID: WL-2024-001
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
