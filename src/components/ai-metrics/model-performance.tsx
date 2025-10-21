'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface ModelPerformanceData {
  modelName: string;
  accuracy: number;
  latency: number;
  status: 'Online' | 'Degraded' | 'Offline';
}

interface ModelPerformanceProps {
  modelPerformanceData: ModelPerformanceData[];
}

export default function ModelPerformance({
  modelPerformanceData,
}: ModelPerformanceProps) {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Online':
        return 'default';
      case 'Degraded':
        return 'secondary';
      case 'Offline':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Model Performance</CardTitle>
        <CardDescription>
          Live metrics for deployed AI models.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Model</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-center">Accuracy</TableHead>
              <TableHead className="text-right">Avg. Latency (ms)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {modelPerformanceData.map((model, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{model.modelName}</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(model.status)}>
                    {model.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-center">
                  <div className="flex items-center gap-2 justify-center">
                    <span>{model.accuracy}%</span>
                    <Progress value={model.accuracy} className="w-24 h-2" />
                  </div>
                </TableCell>
                <TableCell className="text-right">{model.latency}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
