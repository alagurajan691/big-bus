import React, { useContext, useState, useEffect } from 'react';
import { DataContext } from '../../App';
import Card from '../../components/Card';
import Modal from '../../components/Modal';
import { EditIcon, TrashIcon } from '../../components/Icons';
import { Bus, Role, User } from '../../types';
import RouteMap from '../../components/RouteMap';

const ManageBuses: React.FC = () => {
  const { buses, users, setBuses, setUsers } = useContext(DataContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);
  const [highlightedBusId, setHighlightedBusId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
      busNo: '',
      vehicleNo: '',
      routeInfo: '',
      driverId: '' as string | number,
  });

  const highlightedBus = buses.find(b => b.id === highlightedBusId);

  useEffect(() => {
    // This effect runs when we are in "Edit" mode.
    if (selectedBus) {
      setFormData({
        busNo: selectedBus.busNo,
        vehicleNo: selectedBus.vehicleNo,
        routeInfo: selectedBus.routeInfo,
        driverId: selectedBus.driverId || '',
      });
    }
  }, [selectedBus]);

  const drivers = users.filter(user => user.role === Role.DRIVER);

  const getDriverName = (driverId: number | null) => {
    if (!driverId) return 'Not Assigned';
    return users.find(u => u.id === driverId)?.name || 'Unknown Driver';
  };

  const handleDelete = (busId: number) => {
    if (window.confirm('Are you sure you want to delete this bus?')) {
      const busToDelete = buses.find(b => b.id === busId);
      if (busToDelete?.driverId) {
        setUsers(prevUsers => prevUsers.map(u => u.id === busToDelete.driverId ? { ...u, busId: null } : u));
      }
      setBuses(buses.filter(bus => bus.id !== busId));
    }
  };

  const handleEdit = (bus: Bus) => {
    setSelectedBus(bus);
    setIsModalOpen(true);
  };
  
  const handleAddNew = () => {
    setSelectedBus(null); // Ensure we are in "Add" mode
    setFormData({ // Reset form for new entry
        busNo: '',
        vehicleNo: '',
        routeInfo: '',
        driverId: '',
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedBus(null);
    setIsModalOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newDriverId = formData.driverId ? Number(formData.driverId) : null;

    // EDIT MODE
    if (selectedBus) {
        const originalDriverId = selectedBus.driverId;
        const updatedBus = {
            ...selectedBus,
            busNo: formData.busNo,
            vehicleNo: formData.vehicleNo,
            routeInfo: formData.routeInfo,
            driverId: newDriverId,
        };

        setBuses(prevBuses => {
            return prevBuses.map(bus => {
                if (bus.id === selectedBus.id) return updatedBus;
                if (newDriverId && bus.driverId === newDriverId) return { ...bus, driverId: null };
                return bus;
            });
        });

        if (newDriverId !== originalDriverId) {
            setUsers(prevUsers => prevUsers.map(user => {
                if (originalDriverId && user.id === originalDriverId) return { ...user, busId: null };
                if (newDriverId && user.id === newDriverId) return { ...user, busId: selectedBus.id };
                return user;
            }));
        }
    // ADD MODE
    } else {
        const newBusId = Math.max(0, ...buses.map(b => b.id)) + 1;
        const newBus: Bus = {
            id: newBusId,
            busNo: formData.busNo,
            vehicleNo: formData.vehicleNo,
            routeInfo: formData.routeInfo,
            driverId: newDriverId,
            accidentHistory: [],
            location: { lat: 12.9716, lng: 77.5946 }, // Default location
            route: [ { lat: 12.9716, lng: 77.5946 }, { lat: 12.9820, lng: 77.6200 } ], // Simple default route
            currentRouteIndex: 0,
            timetable: { pickup: '08:00 AM', drop: '05:00 PM' },
            stops: [ { name: 'Start', location: { lat: 12.9716, lng: 77.5946 } }, { name: 'End', location: { lat: 12.9820, lng: 77.6200 } } ],
            condition: 'Good',
        };

        setBuses(prevBuses => {
            const busesWithNewOne = [...prevBuses, newBus];
            if (!newDriverId) return busesWithNewOne;
            return busesWithNewOne.map(bus => 
                (bus.id !== newBusId && bus.driverId === newDriverId) ? { ...bus, driverId: null } : bus
            );
        });

        if (newDriverId) {
            setUsers(prevUsers => prevUsers.map(user => 
                user.id === newDriverId ? { ...user, busId: newBusId } : user
            ));
        }
    }

    handleCloseModal();
  };


  return (
    <Card title="All Buses" className="shadow-none">
       <div className="flex justify-end mb-4">
           <button 
               onClick={handleAddNew}
               className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition duration-300 flex items-center space-x-2"
           >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                   <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
               </svg>
               <span>Add Bus</span>
           </button>
       </div>
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
                <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-medium uppercase tracking-wider">Bus No.</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-medium uppercase tracking-wider">Vehicle No.</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-medium uppercase tracking-wider">Assigned Driver</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-medium uppercase tracking-wider">Route Info</th>
                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {buses.map((bus) => (
                <tr 
                    key={bus.id} 
                    className="hover:bg-primary-light transition-colors duration-200"
                    onMouseEnter={() => setHighlightedBusId(bus.id)}
                    onMouseLeave={() => setHighlightedBusId(null)}
                >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-dark">{bus.busNo}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-medium">{bus.vehicleNo}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-medium">{getDriverName(bus.driverId)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-medium">{bus.routeInfo}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                    <button onClick={() => handleEdit(bus)} className="text-primary hover:text-primary-dark"><EditIcon className="w-5 h-5"/></button>
                    <button onClick={() => handleDelete(bus.id)} className="text-danger hover:text-red-700"><TrashIcon className="w-5 h-5"/></button>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
        <div className="hidden lg:block">
           <Card title={highlightedBus ? `Route for ${highlightedBus.busNo}` : "Bus Route Preview"} className="h-full">
             <div className="w-full h-full min-h-[400px]">
              {highlightedBus ? (
                  <RouteMap route={highlightedBus.route} currentLocation={highlightedBus.location} />
              ) : (
                  <div className="flex items-center justify-center h-full text-medium bg-gray-50 rounded-lg">
                    <p>Hover over a bus to see its route.</p>
                  </div>
              )}
            </div>
           </Card>
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={selectedBus ? `Edit Bus ${selectedBus.busNo}` : 'Add New Bus'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label htmlFor="busNo" className="block text-sm font-medium text-medium">Bus Number</label>
            <input type="text" name="busNo" id="busNo" value={formData.busNo} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
          </div>
          <div>
            <label htmlFor="vehicleNo" className="block text-sm font-medium text-medium">Vehicle Number</label>
            <input type="text" name="vehicleNo" id="vehicleNo" value={formData.vehicleNo} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
          </div>
          <div>
            <label htmlFor="routeInfo" className="block text-sm font-medium text-medium">Route Info</label>
            <input type="text" name="routeInfo" id="routeInfo" value={formData.routeInfo} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
          </div>
          <div>
            <label htmlFor="driverId" className="block text-sm font-medium text-medium">Assign Driver</label>
            <select name="driverId" id="driverId" value={formData.driverId} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary">
              <option value="">Not Assigned</option>
              {drivers.map(driver => (
                <option key={driver.id} value={driver.id}>{driver.name}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-end pt-4 space-x-2">
            <button type="button" onClick={handleCloseModal} className="bg-gray-200 text-dark font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition duration-300">Cancel</button>
            <button type="submit" className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition duration-300">Save Changes</button>
          </div>
        </form>
      </Modal>
    </Card>
  );
};

export default ManageBuses;