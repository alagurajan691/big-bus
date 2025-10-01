import React, { useContext, useState, useEffect } from 'react';
import { User } from '../../types';
import { DataContext } from '../../App';
import Card from '../../components/Card';
import Modal from '../../components/Modal';
import { NotificationType } from '../../types';
import { AlertTriangleIcon } from '../../components/Icons';

interface DriverDashboardProps {
  user: User;
  showProfileModal: boolean;
  setShowProfileModal: (show: boolean) => void;
}

const DriverDashboard: React.FC<DriverDashboardProps> = ({ user, showProfileModal, setShowProfileModal }) => {
  const { buses, addNotification, updateBusLocation } = useContext(DataContext);
  const assignedBus = buses.find(bus => bus.driverId === user.id);
  
  const [editableUser, setEditableUser] = useState<User>(user);
  
  useEffect(() => {
    setEditableUser(user);
  }, [user]);

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would be an API call. Here we just close the modal.
    console.log("Updated user:", editableUser);
    setShowProfileModal(false);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditableUser({...editableUser, [e.target.name]: e.target.value});
  }

  const handleEmergency = () => {
    if (!assignedBus) return;
    if (window.confirm("Are you sure you want to send an emergency alert? This will notify the admin and all passengers.")) {
        addNotification({
            type: NotificationType.EMERGENCY,
            title: `Emergency Alert: Bus ${assignedBus.busNo}`,
            message: `Bus ${assignedBus.busNo} has reported an emergency. Current location: Lat ${assignedBus.location.lat.toFixed(4)}, Lng ${assignedBus.location.lng.toFixed(4)}.`,
            recipient: assignedBus.id,
        });
        alert("Emergency alert has been sent.");
    }
  };

  if (!assignedBus) {
    return (
      <Card title="Driver Dashboard">
        <p>You are not assigned to any bus.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-dark">Driver Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Assigned Bus Details" className="md:col-span-2">
          <div className="space-y-2">
            <p><span className="font-semibold">Bus Number:</span> {assignedBus.busNo}</p>
            <p><span className="font-semibold">Vehicle Number:</span> {assignedBus.vehicleNo}</p>
            <p><span className="font-semibold">Route:</span> {assignedBus.routeInfo}</p>
            <p><span className="font-semibold">Condition:</span> 
              <span className={`ml-2 font-semibold ${assignedBus.condition === 'Good' ? 'text-secondary' : 'text-warning'}`}>
                {assignedBus.condition}
              </span>
            </p>
          </div>
        </Card>
        <Card title="Quick Actions">
            <div className="flex flex-col space-y-3">
                <button 
                  onClick={() => updateBusLocation(assignedBus.id)}
                  className="w-full bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition duration-300"
                >
                  Update Location (Simulated)
                </button>
                <button 
                  onClick={() => setShowProfileModal(true)}
                  className="w-full bg-gray-200 text-dark font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition duration-300"
                >
                  Edit My Profile
                </button>
            </div>
        </Card>
      </div>

       <Card>
          <button 
            onClick={handleEmergency}
            className="w-full flex items-center justify-center gap-2 bg-danger text-white font-bold py-3 px-4 rounded-lg hover:bg-red-600 transition duration-300 animate-pulse"
          >
            <AlertTriangleIcon className="w-6 h-6" />
            <span>Emergency Alert</span>
          </button>
        </Card>

       <Modal isOpen={showProfileModal} onClose={() => setShowProfileModal(false)} title="Edit My Profile">
        <form onSubmit={handleProfileUpdate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-medium">Name</label>
            <input type="text" name="name" value={editableUser.name} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-medium">Contact</label>
            <input type="text" name="contact" value={editableUser.contact || ''} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-medium">License Number</label>
            <input type="text" name="license" value={editableUser.license || ''} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" />
          </div>
          <div className="flex justify-end pt-4">
             <button type="submit" className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition duration-300">
              Save Changes
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default DriverDashboard;