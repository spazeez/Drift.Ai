import Header from '@/components/layout/header';
import VehicleStatus from '@/components/dashboard/vehicle-status';
import MaintenanceCharts from '@/components/dashboard/maintenance-charts';
import Recommendations from '@/components/dashboard/recommendations';
import { telematicsHistory } from '@/lib/data';

export default function Dashboard() {
  return (
    <div className="flex flex-col h-full">
      <Header>
        <h1 className="text-xl font-semibold md:text-2xl font-headline">
          Dashboard
        </h1>
      </Header>
      <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
        <div className="grid gap-6">
          <VehicleStatus />
          <MaintenanceCharts
            mileageData={telematicsHistory.mileage}
            oilLifeData={telematicsHistory.oilLife}
          />
          <Recommendations />
        </div>
      </main>
    </div>
  );
}
