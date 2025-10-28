import { useState, useEffect, useRef } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import { CombinedDetectionChart } from "./CombinedDetectionChart";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  FunnelChart,
  Funnel,
  LabelList,
} from "recharts";
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Shield,
  Zap,
  AlertTriangle,
  Clock,
  Target,
  Users,
  DollarSign,
  CheckCircle2,
  XCircle,
  BarChart3,
  Filter,
  Timer,
  Percent,
  Globe,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

export function EnhancedPerformanceDashboard() {
  // Live threats state
  const [liveThreats, setLiveThreats] = useState<Array<{
    id: string;
    level: string;
    time: string;
    desc: string;
    value: string;
  }>>([
    {
      id: "1",
      level: "critical",
      time: "14:35:22",
      desc: "Multi-state token attack detected - CUST-48291",
      value: "S$2,499",
    },
    {
      id: "2",
      level: "high",
      time: "14:34:18",
      desc: "Dormant token reactivation - TKN***9823",
      value: "S$1,850",
    },
    {
      id: "3",
      level: "high",
      time: "14:33:45",
      desc: "3AM drugstore pattern emerging",
      value: "S$499",
    },
    {
      id: "4",
      level: "medium",
      time: "14:32:10",
      desc: "Velocity spike on subscription tokens",
      value: "S$299",
    },
    {
      id: "5",
      level: "critical",
      time: "14:31:55",
      desc: "Cross-channel fraud pattern - TKN***4521",
      value: "S$3,200",
    },
    {
      id: "6",
      level: "high",
      time: "14:30:42",
      desc: "Geographic anomaly detected - Singapore",
      value: "S$850",
    },
    {
      id: "7",
      level: "medium",
      time: "14:29:18",
      desc: "Device fingerprint mismatch",
      value: "S$1,200",
    },
    {
      id: "8",
      level: "high",
      time: "14:28:33",
      desc: "Merchant risk score spike - E-commerce",
      value: "S$675",
    },
  ]);

  const threatCounter = useRef(9);

  // Threat templates for generating new threats
  const threatTemplates = [
    { level: "critical", desc: "Multi-state token attack detected - CUST-{id}", values: ["S$2,499", "S$3,200", "S$1,850", "S$2,100"] },
    { level: "critical", desc: "Account takeover attempt - CUST-{id}", values: ["S$4,500", "S$3,800", "S$2,950"] },
    { level: "high", desc: "Dormant token reactivation - TKN***{id}", values: ["S$1,850", "S$1,200", "S$950"] },
    { level: "high", desc: "Geographic anomaly detected - {location}", values: ["S$850", "S$1,400", "S$675"] },
    { level: "high", desc: "Cross-channel fraud pattern - TKN***{id}", values: ["S$3,200", "S$2,700", "S$1,950"] },
    { level: "high", desc: "Device fingerprint anomaly - CUST-{id}", values: ["S$1,100", "S$890", "S$1,450"] },
    { level: "medium", desc: "Velocity spike on subscription tokens", values: ["S$299", "S$450", "S$350"] },
    { level: "medium", desc: "3AM transaction pattern - unusual timing", values: ["S$499", "S$650", "S$380"] },
    { level: "medium", desc: "Merchant risk score spike - {category}", values: ["S$675", "S$920", "S$540"] },
    { level: "medium", desc: "Token usage pattern deviation", values: ["S$1,200", "S$980", "S$1,350"] },
  ];

  const locations = ["Singapore", "Malaysia", "Indonesia", "Thailand", "Philippines", "Vietnam"];
  const categories = ["E-commerce", "Digital Goods", "Gaming", "Crypto", "Subscription"];

  // Generate new threats periodically
  useEffect(() => {
    const interval = setInterval(() => {
      const template = threatTemplates[Math.floor(Math.random() * threatTemplates.length)];
      const now = new Date();
      const timeStr = now.toTimeString().split(" ")[0];
      
      let desc = template.desc;
      desc = desc.replace("{id}", Math.floor(10000 + Math.random() * 90000).toString());
      desc = desc.replace("{location}", locations[Math.floor(Math.random() * locations.length)]);
      desc = desc.replace("{category}", categories[Math.floor(Math.random() * categories.length)]);
      
      const newThreat = {
        id: threatCounter.current.toString(),
        level: template.level,
        time: timeStr,
        desc: desc,
        value: template.values[Math.floor(Math.random() * template.values.length)],
      };
      
      setLiveThreats((prev) => {
        const updated = [newThreat, ...prev];
        // Keep only last 15 threats
        return updated.slice(0, 15);
      });
      
      threatCounter.current++;
    }, 4000); // New threat every 4 seconds

    return () => clearInterval(interval);
  }, []);

  // Performance comparison data - Three tiers
  const performanceData = [
    { time: "00:00", network: 67, deviceIntel: 82, crossChannel: 92 },
    { time: "04:00", network: 65, deviceIntel: 81, crossChannel: 91 },
    { time: "08:00", network: 66, deviceIntel: 80, crossChannel: 89 },
    { time: "12:00", network: 68, deviceIntel: 83, crossChannel: 93 },
    { time: "16:00", network: 67, deviceIntel: 84, crossChannel: 94 },
    { time: "20:00", network: 66, deviceIntel: 85, crossChannel: 95 },
    { time: "24:00", network: 67.2, deviceIntel: 85.3, crossChannel: 94.7 },
  ];

  // Alert funnel data
  const funnelData = [
    { stage: "Total Alerts", value: 10000, percentage: 100 },
    { stage: "Auto-Cleared", value: 7800, percentage: 78 },
    { stage: "Needs Review", value: 2200, percentage: 22 },
    { stage: "Investigated", value: 1500, percentage: 15 },
    { stage: "Confirmed Fraud", value: 1342, percentage: 13.4 },
  ];

  // False Positive Rate trend
  const fprTrendData = [
    { month: "Jan", clari5: 8.2, network: 34.5 },
    { month: "Feb", clari5: 7.8, network: 35.1 },
    { month: "Mar", clari5: 7.1, network: 33.8 },
    { month: "Apr", clari5: 6.5, network: 36.2 },
    { month: "May", clari5: 5.9, network: 34.9 },
    { month: "Jun", clari5: 5.3, network: 35.7 },
  ];

  // Fraud type breakdown over time
  const fraudTypeTrendData = [
    { week: "W1", accountTakeover: 45, cardTesting: 23, friendlyFraud: 12, synthetic: 8 },
    { week: "W2", accountTakeover: 52, cardTesting: 28, friendlyFraud: 15, synthetic: 11 },
    { week: "W3", accountTakeover: 48, cardTesting: 31, friendlyFraud: 18, synthetic: 14 },
    { week: "W4", accountTakeover: 55, cardTesting: 26, friendlyFraud: 14, synthetic: 16 },
  ];

  // Alert volume by hour (24-hour view)
  const hourlyAlertData = [
    { hour: "00:00", alerts: 45 },
    { hour: "03:00", alerts: 89 },
    { hour: "06:00", alerts: 67 },
    { hour: "09:00", alerts: 234 },
    { hour: "12:00", alerts: 312 },
    { hour: "15:00", alerts: 298 },
    { hour: "18:00", alerts: 356 },
    { hour: "21:00", alerts: 187 },
  ];

  // Model performance metrics
  const modelMetrics = [
    { metric: "Precision", clari5: 94.2, network: 71.5, target: 90 },
    { metric: "Recall", clari5: 89.3, network: 67.0, target: 85 },
    { metric: "F1-Score", clari5: 91.7, network: 69.2, target: 87 },
  ];

  // Cost breakdown
  const costData = [
    { category: "Manual Review", value: 145, color: "#ef4444" },
    { category: "False Positives", value: 98, color: "#f59e0b" },
    { category: "System Operations", value: 67, color: "#5da5c8" },
    { category: "Fraud Losses", value: 234, color: "#dc2626" },
  ];

  // Geographic fraud heatmap data - Southeast Asia focused
  const geoData = [
    { region: "Singapore", fraudRate: 1.8, volume: 52000, prevented: 936 },
    { region: "Malaysia", fraudRate: 2.4, volume: 38000, prevented: 912 },
    { region: "Indonesia", fraudRate: 3.2, volume: 45000, prevented: 1440 },
    { region: "Thailand", fraudRate: 2.7, volume: 31000, prevented: 837 },
    { region: "Philippines", fraudRate: 3.5, volume: 28000, prevented: 980 },
    { region: "Vietnam", fraudRate: 2.9, volume: 25000, prevented: 725 },
  ];



  const getThreatColor = (level: string) => {
    switch (level) {
      case "critical":
        return "border-red-500";
      case "high":
        return "border-amber-500";
      case "medium":
        return "border-blue-400";
      default:
        return "border-gray-300";
    }
  };

  const getThreatBadgeVariant = (level: string): "destructive" | "secondary" | "default" => {
    switch (level) {
      case "critical":
        return "destructive";
      case "high":
        return "secondary";
      default:
        return "default";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-[#5da5c8] flex items-center justify-center">
              <span className="text-white text-xl">C5</span>
            </div>
            <div>
              <h1 className="text-foreground">Clari5 AI TokenGuard - Performance Analytics</h1>
              <p className="text-sm text-muted-foreground">
                Comprehensive fraud detection metrics & operational intelligence
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="bg-green-50 border-green-500 text-green-700 hover:bg-green-100">
              <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
              LIVE
            </Badge>
            <Badge variant="outline" className="bg-primary/5 border-primary/30 text-primary">
              Last Update: 2 sec ago
            </Badge>
          </div>
        </div>
      </Card>

      {/* Main Charts Row 1 - Detection Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Combined Detection Performance */}
        <Card className="lg:col-span-2">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3>Detection Performance - Live Stream</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Real-time fraud detection comparison (daily metrics)
                </p>
              </div>
              <Badge className="bg-green-50 border-green-500 text-green-700">
                <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
                LIVE
              </Badge>
            </div>
            <CombinedDetectionChart />
          </div>
        </Card>

        {/* Live Threat Monitor */}
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3>Live Threat Feed</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {liveThreats.length} active alerts
                </p>
              </div>
              <Badge className="bg-green-50 border-green-500 text-green-700">
                <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
                LIVE
              </Badge>
            </div>
            <ScrollArea className="h-[600px] pr-4">
              <div className="space-y-3">
                {liveThreats.map((threat) => (
                  <div
                    key={threat.id}
                    className={`p-3 rounded-lg bg-muted/30 border-l-4 ${getThreatColor(threat.level)} animate-in slide-in-from-top-2`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Badge
                        variant={getThreatBadgeVariant(threat.level)}
                        className="text-xs uppercase"
                      >
                        {threat.level}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{threat.time}</span>
                    </div>
                    <div className="text-sm mb-1">{threat.desc}</div>
                    <div className="text-sm text-primary">{threat.value}</div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </Card>
      </div>

      {/* Main Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* False Positive Rate Trend */}
        <Card>
          <div className="p-6">
            <h3 className="mb-4">False Positive Rate - 6 Month Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={fprTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="network"
                  name="Network"
                  stroke="#ef4444"
                  fill="#ef4444"
                  fillOpacity={0.3}
                />
                <Area
                  type="monotone"
                  dataKey="clari5"
                  name="Clari5 AI"
                  stroke="#1e7eac"
                  fill="#1e7eac"
                  fillOpacity={0.4}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Alert Funnel */}
        <Card>
          <div className="p-6">
            <h3 className="mb-4">Alert Processing Funnel</h3>
            <div className="space-y-3">
              {funnelData.map((stage, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-1 text-sm">
                    <span className="text-muted-foreground">{stage.stage}</span>
                    <span>{stage.value.toLocaleString()}</span>
                  </div>
                  <div className="relative h-8 bg-muted rounded-lg overflow-hidden">
                    <div
                      className={`h-full ${
                        index === 0
                          ? "bg-gradient-to-r from-primary to-[#5da5c8]"
                          : index === funnelData.length - 1
                          ? "bg-gradient-to-r from-red-500 to-red-600"
                          : "bg-gradient-to-r from-[#5da5c8] to-[#9cc9e0]"
                      }`}
                      style={{ width: `${stage.percentage}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs text-white font-medium">{stage.percentage}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Time to Detection */}
        <Card>
          <div className="p-6">
            <h3 className="mb-4">Alert Volume by Hour</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={hourlyAlertData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="hour" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="alerts" 
                  name="Alerts" 
                  fill="#1e7eac" 
                  fillOpacity={0.3}
                  stroke="#1e7eac" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Main Charts Row 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Fraud Type Trends */}
        <Card className="lg:col-span-2">
          <div className="p-6">
            <h3 className="mb-4">Fraud Type Trends - Last 4 Weeks</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={fraudTypeTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="week" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="accountTakeover"
                  stackId="1"
                  name="Account Takeover"
                  stroke="#ef4444"
                  fill="#ef4444"
                />
                <Area
                  type="monotone"
                  dataKey="cardTesting"
                  stackId="1"
                  name="Card Testing"
                  stroke="#f59e0b"
                  fill="#f59e0b"
                />
                <Area
                  type="monotone"
                  dataKey="friendlyFraud"
                  stackId="1"
                  name="Friendly Fraud"
                  stroke="#1e7eac"
                  fill="#1e7eac"
                />
                <Area
                  type="monotone"
                  dataKey="synthetic"
                  stackId="1"
                  name="Synthetic Identity"
                  stroke="#8b5cf6"
                  fill="#8b5cf6"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Model Performance Comparison */}
        <Card>
          <div className="p-6">
            <h3 className="mb-4">Model Performance Metrics</h3>
            <div className="space-y-4">
              {modelMetrics.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2 text-sm">
                    <span className="text-muted-foreground">{item.metric}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-primary">{item.clari5}%</span>
                      <span className="text-muted-foreground">vs</span>
                      <span className="text-red-500">{item.network}%</span>
                    </div>
                  </div>
                  <div className="relative h-4 bg-muted rounded-full overflow-hidden">
                    <div
                      className="absolute h-full bg-red-200"
                      style={{ width: `${item.network}%` }}
                    />
                    <div
                      className="absolute h-full bg-gradient-to-r from-primary to-[#5da5c8]"
                      style={{ width: `${item.clari5}%` }}
                    />
                    <div
                      className="absolute h-full border-l-2 border-gray-400"
                      style={{ left: `${item.target}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-muted-foreground">Target: {item.target}%</span>
                    <span className="text-xs text-green-600">
                      +{(item.clari5 - item.network).toFixed(1)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Cost Breakdown */}
        <Card>
          <div className="p-6">
            <h3 className="mb-4">Cost Analysis (Monthly)</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={costData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {costData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number) => `$${value}K`}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {costData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-muted-foreground">{item.category}</span>
                  </div>
                  <span>${item.value}K</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Geographic Analysis - Southeast Asia */}
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3>Southeast Asia Fraud Analysis</h3>
            <Globe className="w-5 h-5 text-primary" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-4">
            {geoData.map((region, index) => (
              <div
                key={index}
                className="p-4 bg-secondary/30 rounded-lg border border-border hover:border-primary transition-all"
              >
                <div className="text-sm text-muted-foreground mb-2">{region.region}</div>
                <div className="text-2xl mb-1">{region.fraudRate}%</div>
                <Separator className="my-2" />
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Volume:</span>
                    <span className="text-foreground">{region.volume.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Prevented:</span>
                    <span className="text-primary">{region.prevented.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Key Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Alerts Processed */}
        <Card className="border-t-4 border-t-primary">
          <div className="p-4">
            <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
              Alerts Processed
            </div>
            <div className="text-3xl mb-1">2,467</div>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <TrendingUp className="w-3 h-3" />
              +18% vs yesterday
            </div>
          </div>
        </Card>

        {/* Detection Rate */}
        <Card className="border-t-4 border-t-primary">
          <div className="p-4">
            <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
              Detection Rate
            </div>
            <div className="text-3xl mb-1">89.3%</div>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <TrendingUp className="w-3 h-3" />
              +33% vs 67%
            </div>
          </div>
        </Card>

        {/* False Positive Rate */}
        <Card className="border-t-4 border-t-primary">
          <div className="p-4">
            <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
              False Positive Rate
            </div>
            <div className="text-3xl mb-1">5.3%</div>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <TrendingDown className="w-3 h-3" />
              -85% vs 35.7%
            </div>
          </div>
        </Card>

        {/* Fraud Prevented */}
        <Card className="border-t-4 border-t-primary">
          <div className="p-4">
            <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
              Fraud Prevented
            </div>
            <div className="text-3xl mb-1">S$4.7M</div>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <TrendingUp className="w-3 h-3" />
              +S$2.8M YoY
            </div>
          </div>
        </Card>

        {/* Response Time */}
        <Card className="border-t-4 border-t-primary">
          <div className="p-4">
            <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
              Avg Response Time
            </div>
            <div className="text-3xl mb-1">87ms</div>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <TrendingUp className="w-3 h-3" />
              96% faster
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
