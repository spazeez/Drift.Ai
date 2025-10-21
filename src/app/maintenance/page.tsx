'use client';
import { useState } from 'react';
import Header from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { vehicles } from '@/lib/data';
import { suggestMaintenance } from '@/app/actions';
import { Loader2 } from 'lucide-react';

interface MaintenanceItem {
  item: string;
  description: string;
  dueDate: string;
}

interface MaintenanceResult {
  maintenanceSchedule?: string;
  reasoning?: string;
  error?: string;
}

export default function MaintenancePage() {
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<MaintenanceResult | null>(null);
  const [schedule, setSchedule] = useState<MaintenanceItem[]>([]);

  const selectedVehicle = vehicles.find((v) => v.id === selectedVehicleId);

  const handleSubmit = async () => {
    if (!selectedVehicle) return;
    setIsLoading(true);
    setResult(null);
    setSchedule([]);
    const response = await suggestMaintenance(
      selectedVehicle.id,
      selectedVehicle.telematicsData,
      selectedVehicle.historicalServiceData
    );
    setResult(response);
    if (response.maintenanceSchedule) {
      try {
        const parsedSchedule = JSON.parse(response.maintenanceSchedule);
        setSchedule(parsedSchedule.maintenanceItems || []);
      } catch (error) {
        console.error('Failed to parse maintenance schedule:', error);
        setResult({
          error: 'Failed to parse the maintenance schedule from AI.',
        });
      }
    }
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full">
      <Header>
        <h1 className="text-xl font-semibold md:text-2xl font-headline">
          Predictive Maintenance
        </h1>
      </Header>
      <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
        <div className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Generate Maintenance Schedule</CardTitle>
              <CardDescription>
                Select a vehicle to generate an AI-powered predictive
                maintenance schedule based on its telematics and service
                history.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row items-center gap-4">
              <Select onValueChange={setSelectedVehicleId} value={selectedVehicleId || ''}>
                <SelectTrigger className="w-full sm:w-[300px]">
                  <SelectValue placeholder="Select a vehicle" />
                </SelectTrigger>
                <SelectContent>
                  {vehicles.map((vehicle) => (
                    <SelectItem key={vehicle.id} value={vehicle.id}>
                      {vehicle.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                onClick={handleSubmit}
                disabled={!selectedVehicleId || isLoading}
                className="w-full sm:w-auto"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" />
                    <span>Generating...</span>
                  </>
                ) : (
                  'Suggest Maintenance'
                )}
              </Button>
            </CardContent>
          </Card>

          {result && (
            <div className="space-y-6">
              {result.error && (
                <Card className="border-destructive">
                  <CardHeader>
                    <CardTitle className="text-destructive">Error</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>{result.error}</p>
                  </CardContent>
                </Card>
              )}
              {result.reasoning && (
                <Card>
                  <CardHeader>
                    <CardTitle>AI Reasoning</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{result.reasoning}</p>
                  </CardContent>
                </Card>
              )}
              {schedule.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Suggested Maintenance Schedule</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Item</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead>Due Date</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {schedule.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{item.item}</TableCell>
                            <TableCell>{item.description}</TableCell>
                            <TableCell>{item.dueDate}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
