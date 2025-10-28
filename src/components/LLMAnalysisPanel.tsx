import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Checkbox } from "./ui/checkbox";
import { Brain, Rocket, ChevronDown, ChevronUp } from "lucide-react";

interface LLMAnalysisPanelProps {
  selectedCount: number;
  onRunAnalysis?: (config: {
    analysisType: string;
    contextDepth: string;
    includeOptions: {
      customerHistory: boolean;
      deviceFingerprints: boolean;
      relatedTokens: boolean;
      merchantRiskProfile: boolean;
      geographicPatterns: boolean;
    };
  }) => void;
  viewOnly?: boolean;
  initialConfig?: {
    analysisType: string;
    contextDepth: string;
    includeOptions: {
      customerHistory: boolean;
      deviceFingerprints: boolean;
      relatedTokens: boolean;
      merchantRiskProfile: boolean;
      geographicPatterns: boolean;
    };
  };
}

export function LLMAnalysisPanel({ 
  selectedCount, 
  onRunAnalysis, 
  viewOnly = false,
  initialConfig 
}: LLMAnalysisPanelProps) {
  const [analysisType, setAnalysisType] = useState(
    initialConfig?.analysisType || "batch-pattern"
  );
  const [contextDepth, setContextDepth] = useState(
    initialConfig?.contextDepth || "standard"
  );
  const [includeOptions, setIncludeOptions] = useState(
    initialConfig?.includeOptions || {
      customerHistory: true,
      deviceFingerprints: true,
      relatedTokens: true,
      merchantRiskProfile: true,
      geographicPatterns: true,
    }
  );

  // Collapsible states
  const [isAnalysisTypeOpen, setIsAnalysisTypeOpen] = useState(true);
  const [isContextDepthOpen, setIsContextDepthOpen] = useState(true);
  const [isDataPointsOpen, setIsDataPointsOpen] = useState(true);

  const handleIncludeOptionChange = (
    key: keyof typeof includeOptions
  ) => {
    setIncludeOptions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleRunAnalysis = () => {
    const config = {
      analysisType,
      contextDepth,
      includeOptions,
    };

    console.log("Running LLM Analysis:", {
      selectedCount,
      ...config,
    });

    if (onRunAnalysis) {
      onRunAnalysis(config);
    }
  };

  // Get display names for selected values
  const getAnalysisTypeDisplay = () => {
    const types = {
      "individual": "Individual Analysis",
      "batch-pattern": "Batch Pattern Analysis", 
      "network-graph": "Network Graph Analysis",
      "merchant-breach": "Merchant Breach Investigation"
    };
    return types[analysisType as keyof typeof types] || analysisType;
  };

  const getContextDepthDisplay = () => {
    const depths = {
      "quick": "Quick Scan (~5 seconds)",
      "standard": "Standard Analysis (~30 seconds)",
      "deep": "Deep Investigation (~2 minutes)"
    };
    return depths[contextDepth as keyof typeof depths] || contextDepth;
  };

  const getSelectedDataPointsCount = () => {
    return Object.values(includeOptions).filter(Boolean).length;
  };

  return (
    <div className="w-full space-y-6">
      {/* Selected Count */}
      {!viewOnly && (
        <div className="p-4 bg-primary/10 rounded-md border border-primary/20 text-center">
          <p className="text-primary">
            Selected Transactions: <span className="font-semibold text-xl">{selectedCount}</span>
          </p>
        </div>
      )}

      {/* Analysis Type - Collapsible */}
      <Card>
        <div 
          className="p-4 cursor-pointer flex items-center justify-between hover:bg-accent/50 transition-colors"
          onClick={() => setIsAnalysisTypeOpen(!isAnalysisTypeOpen)}
        >
          <div className="flex-1">
            <Label className="text-base cursor-pointer">Analysis Type</Label>
            <p className="text-sm text-muted-foreground mt-1">
              {isAnalysisTypeOpen ? "Choose the type of AI analysis to perform" : getAnalysisTypeDisplay()}
            </p>
          </div>
          {isAnalysisTypeOpen ? (
            <ChevronUp className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          )}
        </div>

        {isAnalysisTypeOpen && (
          <div className="px-4 pb-4 border-t border-border/50">
            <RadioGroup 
              value={analysisType} 
              onValueChange={setAnalysisType}
              disabled={viewOnly}
              className="grid grid-cols-1 gap-3 mt-4"
            >
              <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
                <RadioGroupItem value="individual" id="individual" />
                <Label htmlFor="individual" className="cursor-pointer flex-1">
                  <div className="font-medium">Individual Analysis</div>
                  <div className="text-xs text-muted-foreground">Analyze each transaction separately</div>
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
                <RadioGroupItem value="batch-pattern" id="batch-pattern" />
                <Label htmlFor="batch-pattern" className="cursor-pointer flex-1">
                  <div className="font-medium">Batch Pattern Analysis</div>
                  <div className="text-xs text-muted-foreground">Identify patterns across selected transactions</div>
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
                <RadioGroupItem value="network-graph" id="network-graph" />
                <Label htmlFor="network-graph" className="cursor-pointer flex-1">
                  <div className="font-medium">Network Graph Analysis</div>
                  <div className="text-xs text-muted-foreground">Visualize connections between entities</div>
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
                <RadioGroupItem value="merchant-breach" id="merchant-breach" />
                <Label htmlFor="merchant-breach" className="cursor-pointer flex-1">
                  <div className="font-medium">Merchant Breach Investigation Analysis & Investigation</div>
                  <div className="text-xs text-muted-foreground">Analyze merchant-side token compromise patterns</div>
                </Label>
              </div>
            </RadioGroup>
          </div>
        )}
      </Card>

      {/* Context Depth - Collapsible */}
      <Card>
        <div 
          className="p-4 cursor-pointer flex items-center justify-between hover:bg-accent/50 transition-colors"
          onClick={() => setIsContextDepthOpen(!isContextDepthOpen)}
        >
          <div className="flex-1">
            <Label className="text-base cursor-pointer">Context Depth</Label>
            <p className="text-sm text-muted-foreground mt-1">
              {isContextDepthOpen ? "Select how deep the AI should analyze" : getContextDepthDisplay()}
            </p>
          </div>
          {isContextDepthOpen ? (
            <ChevronUp className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          )}
        </div>

        {isContextDepthOpen && (
          <div className="px-4 pb-4 border-t border-border/50">
            <RadioGroup 
              value={contextDepth} 
              onValueChange={setContextDepth}
              disabled={viewOnly}
              className="grid grid-cols-1 gap-3 mt-4"
            >
              <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
                <RadioGroupItem value="quick" id="quick" />
                <Label htmlFor="quick" className="cursor-pointer flex-1">
                  <div className="font-medium">Quick Scan</div>
                  <div className="text-xs text-muted-foreground">Surface-level analysis (~5 seconds)</div>
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
                <RadioGroupItem value="standard" id="standard" />
                <Label htmlFor="standard" className="cursor-pointer flex-1">
                  <div className="font-medium">Standard Analysis</div>
                  <div className="text-xs text-muted-foreground">Comprehensive review (~30 seconds)</div>
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
                <RadioGroupItem value="deep" id="deep" />
                <Label htmlFor="deep" className="cursor-pointer flex-1">
                  <div className="font-medium">Deep Investigation</div>
                  <div className="text-xs text-muted-foreground">In-depth forensic analysis (~2 minutes)</div>
                </Label>
              </div>
            </RadioGroup>
          </div>
        )}
      </Card>

      {/* Data Points to Include - Collapsible */}
      <Card>
        <div 
          className="p-4 cursor-pointer flex items-center justify-between hover:bg-accent/50 transition-colors"
          onClick={() => setIsDataPointsOpen(!isDataPointsOpen)}
        >
          <div className="flex-1">
            <Label className="text-base cursor-pointer">Data Points to Include</Label>
            <p className="text-sm text-muted-foreground mt-1">
              {isDataPointsOpen 
                ? "Select which data sources to analyze" 
                : `${getSelectedDataPointsCount()} of 5 data sources selected`
              }
            </p>
          </div>
          {isDataPointsOpen ? (
            <ChevronUp className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          )}
        </div>

        {isDataPointsOpen && (
          <div className="px-4 pb-4 border-t border-border/50">
            <div className="space-y-3 mt-4">
              <div className="flex items-center gap-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
                <Checkbox
                  id="customer-history"
                  checked={includeOptions.customerHistory}
                  onCheckedChange={() =>
                    handleIncludeOptionChange("customerHistory")
                  }
                  disabled={viewOnly}
                />
                <Label htmlFor="customer-history" className="cursor-pointer flex-1">
                  <div className="font-medium">Customer History</div>
                  <div className="text-xs text-muted-foreground">Past transactions and behavioral patterns</div>
                </Label>
              </div>
              <div className="flex items-center gap-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
                <Checkbox
                  id="device-fingerprints"
                  checked={includeOptions.deviceFingerprints}
                  onCheckedChange={() =>
                    handleIncludeOptionChange("deviceFingerprints")
                  }
                  disabled={viewOnly}
                />
                <Label htmlFor="device-fingerprints" className="cursor-pointer flex-1">
                  <div className="font-medium">Device Fingerprints</div>
                  <div className="text-xs text-muted-foreground">Device IDs, browser data, and hardware info</div>
                </Label>
              </div>
              <div className="flex items-center gap-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
                <Checkbox
                  id="related-tokens"
                  checked={includeOptions.relatedTokens}
                  onCheckedChange={() =>
                    handleIncludeOptionChange("relatedTokens")
                  }
                  disabled={viewOnly}
                />
                <Label htmlFor="related-tokens" className="cursor-pointer flex-1">
                  <div className="font-medium">Related Tokens</div>
                  <div className="text-xs text-muted-foreground">Associated payment tokens and methods</div>
                </Label>
              </div>
              <div className="flex items-center gap-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
                <Checkbox
                  id="merchant-risk"
                  checked={includeOptions.merchantRiskProfile}
                  onCheckedChange={() =>
                    handleIncludeOptionChange("merchantRiskProfile")
                  }
                  disabled={viewOnly}
                />
                <Label htmlFor="merchant-risk" className="cursor-pointer flex-1">
                  <div className="font-medium">Merchant Risk Profile</div>
                  <div className="text-xs text-muted-foreground">Merchant reputation and fraud history</div>
                </Label>
              </div>
              <div className="flex items-center gap-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
                <Checkbox
                  id="geographic-patterns"
                  checked={includeOptions.geographicPatterns}
                  onCheckedChange={() =>
                    handleIncludeOptionChange("geographicPatterns")
                  }
                  disabled={viewOnly}
                />
                <Label htmlFor="geographic-patterns" className="cursor-pointer flex-1">
                  <div className="font-medium">ASEAN Geographic Patterns</div>
                  <div className="text-xs text-muted-foreground">ASEAN location data and travel patterns</div>
                </Label>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Run Analysis Button */}
      {!viewOnly && (
        <div className="pt-4 border-t border-border">
          <Button
            onClick={handleRunAnalysis}
            className="w-full h-12"
            disabled={selectedCount === 0}
          >
            <Rocket className="w-5 h-5 mr-2" />
            Run LLM Analysis
          </Button>
          {selectedCount === 0 && (
            <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-md">
              <p className="text-sm text-amber-800 text-center">
                ⚠️ Please select transactions from the table above to run analysis
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}