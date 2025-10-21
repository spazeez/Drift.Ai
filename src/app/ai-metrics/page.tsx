import Header from '@/components/layout/header';
import ModelPerformance from '@/components/ai-metrics/model-performance';
import UsageStatistics from '@/components/ai-metrics/usage-statistics';
import CostAnalysis from '@/components/ai-metrics/cost-analysis';
import UserFeedback from '@/components/ai-metrics/user-feedback';
import {
  aiMetrics,
  modelPerformanceData,
  tokenUsageData,
} from '@/lib/data';

export default function AiMetricsPage() {
  return (
    <div className="flex flex-col h-full">
      <Header>
        <h1 className="text-xl font-semibold md:text-2xl font-headline">
          AI Metrics
        </h1>
      </Header>
      <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
        <div className="grid gap-6">
          <UsageStatistics
            metrics={aiMetrics}
            tokenUsageData={tokenUsageData}
          />
          <ModelPerformance modelPerformanceData={modelPerformanceData} />
          <div className="grid md:grid-cols-2 gap-6">
            <CostAnalysis />
            <UserFeedback />
          </div>
        </div>
      </main>
    </div>
  );
}
