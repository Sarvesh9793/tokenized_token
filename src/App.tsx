import { useState } from "react";
import { FilterPanel } from "./components/FilterPanel";
import { TransactionTable } from "./components/TransactionTable";
import { LLMAnalysisPanel } from "./components/LLMAnalysisPanel";
import { LLMAnalysisResultsDisplay } from "./components/LLMAnalysisResultsDisplay";
import { EnhancedPerformanceDashboard } from "./components/EnhancedPerformanceDashboard";
import { CaseReplaySystem } from "./components/CaseReplaySystem";
import { transactions } from "./data/transactions";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { ScrollArea } from "./components/ui/scroll-area";
import logo from "figma:asset/6dfdb4c1a68d250267231b32de1f1a07e05b6acf.png";

export default function App() {
  const [selectedTransactionIds, setSelectedTransactionIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("performance");
  const [analysisConfig, setAnalysisConfig] = useState<{
    selectedCount: number;
    analysisType: string;
    contextDepth: string;
    includeOptions: {
      customerHistory: boolean;
      deviceFingerprints: boolean;
      relatedTokens: boolean;
      merchantRiskProfile: boolean;
      geographicPatterns: boolean;
    };
  } | null>(null);

  const handleRunAnalysis = (config: {
    analysisType: string;
    contextDepth: string;
    includeOptions: {
      customerHistory: boolean;
      deviceFingerprints: boolean;
      relatedTokens: boolean;
      merchantRiskProfile: boolean;
      geographicPatterns: boolean;
    };
  }) => {
    setAnalysisConfig({
      selectedCount: selectedTransactionIds.length,
      ...config,
    });
    setActiveTab("results");
  };

  const handleBackToAnalysis = () => {
    setActiveTab("analysis");
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-start justify-between gap-8">
          <div>
            <h1>Clari5 Genie for Tokenized Payments Fraud Detection</h1>
            <p className="text-muted-foreground">
              Filter and analyze tokenized payment transactions
            </p>
          </div>
          <img src={logo} alt="Clari5 - A Perfios Company" className="h-16" />
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="performance">Performance Dashboard</TabsTrigger>
            <TabsTrigger value="monitoring">Transaction Monitoring</TabsTrigger>
            <TabsTrigger value="analysis">LLM Analysis</TabsTrigger>
            <TabsTrigger value="results" disabled={!analysisConfig}>
              Analysis Results
            </TabsTrigger>
            <TabsTrigger value="replay">Case Replay</TabsTrigger>
          </TabsList>

          <TabsContent value="performance">
            <EnhancedPerformanceDashboard />
          </TabsContent>

          <TabsContent value="monitoring">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <FilterPanel />
              </div>
              
              <div className="lg:col-span-2">
                <TransactionTable 
                  transactions={transactions}
                  selectedIds={selectedTransactionIds}
                  onSelectionChange={setSelectedTransactionIds}
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="analysis">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Sidebar - Configure AI Analysis Type */}
              <div className="lg:col-span-1">
                <div className="bg-card border border-border rounded-lg overflow-hidden sticky top-6">
                  <div className="bg-secondary/50 px-6 py-4 border-b border-border">
                    <h2>Configure AI Analysis</h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Set analysis type & options
                    </p>
                  </div>
                  <ScrollArea className="h-[calc(100vh-16rem)]">
                    <div className="p-6">
                      <LLMAnalysisPanel 
                        selectedCount={selectedTransactionIds.length}
                        onRunAnalysis={handleRunAnalysis}
                      />
                    </div>
                  </ScrollArea>
                </div>
              </div>

              {/* Right Side - Select Transactions */}
              <div className="lg:col-span-2">
                <div className="bg-card border border-border rounded-lg overflow-hidden">
                  <div className="bg-secondary/50 px-6 py-4 border-b border-border">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2>Select Transactions for Analysis</h2>
                        <p className="text-sm text-muted-foreground mt-1">
                          Choose one or more transactions to include in your AI analysis
                        </p>
                      </div>
                      {selectedTransactionIds.length > 0 && (
                        <div className="bg-primary text-primary-foreground px-4 py-2 rounded-md">
                          <div className="text-sm">Selected</div>
                          <div className="text-2xl">{selectedTransactionIds.length}</div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="p-6">
                    <TransactionTable 
                      transactions={transactions}
                      selectedIds={selectedTransactionIds}
                      onSelectionChange={setSelectedTransactionIds}
                    />
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="results">
            {analysisConfig && (
              <LLMAnalysisResultsDisplay
                config={analysisConfig}
                onBack={handleBackToAnalysis}
              />
            )}
          </TabsContent>

          <TabsContent value="replay">
            <CaseReplaySystem />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
