import React, { useContext } from 'react';
import { User, Role } from '../../types';
import { DataContext } from '../../App';
import Card from '../../components/Card';
import RouteMap from '../../components/RouteMap';

interface BusDetailsPageProps {
  user: User;
}

const BusDetailsPage: React.FC<BusDetailsPageProps> = ({ user }) => {
  const { buses, users } = useContext(DataContext);
  const assignedBus = buses.find(bus => bus.id === user.busId);
  const driver = assignedBus ? users.find(u => u.id === assignedBus.driverId) : null;

  if (!assignedBus) {
    return (
      <Card title="My Bus">
        <p className="text-center text-medium">You are not currently assigned to a bus.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
       <h2 className="text-3xl font-bold text-dark">Bus Details: {assignedBus.busNo}</h2>
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
            <Card title="Live Route and Location">
                <div className="w-full aspect-video">
                    <RouteMap route={assignedBus.route} currentLocation={assignedBus.location} stops={assignedBus.stops} />
                </div>
            </Card>
            <Card title="Timetable & Stops">
                <div className="flex justify-around items-center text-center p-4 bg-gray-50 rounded-lg">
                    <div>
                        <p className="text-sm text-medium">Morning Pickup</p>
                        <p className="text-2xl font-bold text-primary">{assignedBus.timetable.pickup}</p>
                    </div>
                    <div>
                        <p className="text-sm text-medium">Evening Drop</p>
                        <p className="text-2xl font-bold text-primary">{assignedBus.timetable.drop}</p>
                    </div>
                </div>
                <div className="mt-4">
                    <h4 className="font-semibold mb-2">Stops:</h4>
                    <ul className="space-y-2">
                        {assignedBus.stops.map(stop => (
                            <li key={stop.name} className="flex items-center p-2 border-b border-gray-100 last:border-b-0">
                                <span className="w-4 h-4 bg-gray-300 rounded-full mr-3"></span>
                                {stop.name}
                            </li>
                        ))}
                    </ul>
                </div>
            </Card>
        </div>
        <div className="lg:col-span-1 space-y-6">
             <Card title="Bus Information">
                <div className="space-y-2 text-sm">
                    <p><span className="font-semibold">Vehicle No:</span> {assignedBus.vehicleNo}</p>
                    <p><span className="font-semibold">Route:</span> {assignedBus.routeInfo}</p>
                </div>
            </Card>
            <Card title="Bus Status & History">
                <div className="space-y-4 text-sm">
                    <div>
                        <p className="font-semibold text-medium mb-1">Current Condition</p>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold leading-none text-white ${assignedBus.condition === 'Good' ? 'bg-secondary' : 'bg-warning'}`}>
                            {assignedBus.condition}
                        </span>
                    </div>
                    <div>
                        <p className="font-semibold text-medium">Accident History</p>
                        {assignedBus.accidentHistory.length > 0 ? (
                            <ul className="list-disc list-inside space-y-1 pl-4 mt-1 text-medium">
                                {assignedBus.accidentHistory.map((item, index) => <li key={index}>{item}</li>)}
                            </ul>
                        ) : <p className="text-medium italic mt-1">No incidents recorded.</p>}
                    </div>
                </div>
            </Card>
            {driver && (
                <Card title="Driver Information">
                    <div className="space-y-2 text-sm">
                        <p><span className="font-semibold">Name:</span> {driver.name}</p>
                        <p><span className="font-semibold">Contact:</span> {driver.contact || 'N/A'}</p>
                        <p><span className="font-semibold">License No:</span> {driver.license || 'N/A'}</p>
                    </div>
                </Card>
            )}
        </div>
       </div>
    </div>
  );
};

export default BusDetailsPage;