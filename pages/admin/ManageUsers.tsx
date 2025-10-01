import React, { useContext, useState } from 'react';
import { DataContext } from '../../App';
import Card from '../../components/Card';
import { Role, User } from '../../types';
import { EditIcon, TrashIcon } from '../../components/Icons';
import Modal from '../../components/Modal';

const ManageUsers: React.FC = () => {
  const { users, setUsers, buses } = useContext(DataContext);
  
  // State for viewing driver details
  const [selectedDriver, setSelectedDriver] = useState<User | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  // State for adding a new user
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const initialNewUserState = {
    name: '',
    email: '',
    password: '',
    role: Role.STUDENT,
    studentId: '',
    contact: '',
    license: '',
  };
  const [newUser, setNewUser] = useState(initialNewUserState);


  const handleDelete = (userId: number) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== userId));
    }
  };

  // Handlers for viewing details modal
  const handleRowClick = (user: User) => {
    if (user.role === Role.DRIVER) {
      setSelectedDriver(user);
      setIsDetailsModalOpen(true);
    }
  };
  const handleCloseDetailsModal = () => {
    setIsDetailsModalOpen(false);
    setSelectedDriver(null);
  };
  
  // Handlers for adding new user modal
  const handleOpenAddModal = () => {
    setNewUser(initialNewUserState); // Reset form
    setIsAddModalOpen(true);
  };

  const handleCloseAddModal = () => {
    setIsAddModalOpen(false);
  };

  const handleNewUserChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewUser(prev => ({ ...prev, [name]: value }));
  };

  const handleAddNewUser = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = Math.max(0, ...users.map(u => u.id)) + 1;
    let finalNewUser: Partial<User> = {
        id: newId,
        name: newUser.name,
        email: newUser.email,
        password: newUser.password,
        role: newUser.role as Role,
        busId: null, // New users are not assigned to a bus initially
    };
    
    switch (newUser.role) {
        case Role.STUDENT:
            finalNewUser.studentId = newUser.studentId;
            finalNewUser.feePaid = false; // Default
            break;
        case Role.DRIVER:
            finalNewUser.contact = newUser.contact;
            finalNewUser.license = newUser.license;
            finalNewUser.accidentHistory = [];
            break;
        case Role.STAFF:
            finalNewUser.feePaid = true; // Staff don't pay fees, just set to true
            break;
    }

    setUsers(prev => [...prev, finalNewUser as User]);
    handleCloseAddModal();
  };

  return (
    <>
      <Card title="All Users" className="shadow-none">
         <div className="flex justify-end mb-4">
           <button 
               onClick={handleOpenAddModal}
               className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition duration-300 flex items-center space-x-2"
           >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                   <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
               </svg>
               <span>Add User</span>
           </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-medium uppercase tracking-wider">Name</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-medium uppercase tracking-wider">Email</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-medium uppercase tracking-wider">Role</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-medium uppercase tracking-wider">Bus ID</th>
                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr 
                  key={user.id} 
                  className={`hover:bg-gray-50 ${user.role === Role.DRIVER ? 'cursor-pointer' : ''}`}
                  onClick={() => handleRowClick(user)}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-dark">{user.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-medium">{user.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.role === Role.ADMIN ? 'bg-red-100 text-red-800' : user.role === Role.DRIVER ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-medium">{user.busId || 'N/A'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                    <button onClick={(e) => e.stopPropagation()} className="text-primary hover:text-primary-dark"><EditIcon className="w-5 h-5" /></button>
                    <button onClick={(e) => { e.stopPropagation(); handleDelete(user.id); }} className="text-danger hover:text-red-700"><TrashIcon className="w-5 h-5" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={isDetailsModalOpen} onClose={handleCloseDetailsModal} title={`Driver Details: ${selectedDriver?.name}`}>
        {selectedDriver && (
          <div className="space-y-4 text-sm text-dark">
            <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-medium">Email</span>
                <span>{selectedDriver.email}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-medium">Contact</span>
                <span>{selectedDriver.contact || 'N/A'}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-medium">License No.</span>
                <span>{selectedDriver.license || 'N/A'}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-medium">Assigned Bus</span>
                <span>
                    {(() => {
                      const assignedBus = buses.find(bus => bus.id === selectedDriver.busId);
                      return assignedBus 
                        ? `${assignedBus.busNo} (${assignedBus.vehicleNo})` 
                        : 'Not Assigned';
                    })()}
                </span>
            </div>
            <div>
                <span className="font-semibold text-medium">Accident History</span>
                {selectedDriver.accidentHistory && selectedDriver.accidentHistory.length > 0 ? (
                  <ul className="list-disc list-inside pl-4 mt-1 text-medium">
                    {selectedDriver.accidentHistory.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-medium italic mt-1">No incidents recorded.</p>
                )}
            </div>
        </div>
        )}
      </Modal>

      <Modal isOpen={isAddModalOpen} onClose={handleCloseAddModal} title="Add New User">
        <form onSubmit={handleAddNewUser} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-medium">Full Name</label>
            <input type="text" name="name" id="name" value={newUser.name} onChange={handleNewUserChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-medium">Email</label>
            <input type="email" name="email" id="email" value={newUser.email} onChange={handleNewUserChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
          </div>
           <div>
            <label htmlFor="password" className="block text-sm font-medium text-medium">Password</label>
            <input type="password" name="password" id="password" value={newUser.password} onChange={handleNewUserChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
          </div>
          <div>
            <label htmlFor="role" className="block text-sm font-medium text-medium">Role</label>
            <select name="role" id="role" value={newUser.role} onChange={handleNewUserChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary">
              <option value={Role.STUDENT}>Student</option>
              <option value={Role.STAFF}>Staff</option>
              <option value={Role.DRIVER}>Driver</option>
            </select>
          </div>

          {newUser.role === Role.STUDENT && (
            <div>
              <label htmlFor="studentId" className="block text-sm font-medium text-medium">Student ID</label>
              <input type="text" name="studentId" id="studentId" value={newUser.studentId} onChange={handleNewUserChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
            </div>
          )}

          {newUser.role === Role.DRIVER && (
            <>
              <div>
                <label htmlFor="contact" className="block text-sm font-medium text-medium">Contact Number</label>
                <input type="text" name="contact" id="contact" value={newUser.contact} onChange={handleNewUserChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
              </div>
              <div>
                <label htmlFor="license" className="block text-sm font-medium text-medium">License Number</label>
                <input type="text" name="license" id="license" value={newUser.license} onChange={handleNewUserChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
              </div>
            </>
          )}

          <div className="flex justify-end pt-4 space-x-2">
            <button type="button" onClick={handleCloseAddModal} className="bg-gray-200 text-dark font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition duration-300">Cancel</button>
            <button type="submit" className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition duration-300">Add User</button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default ManageUsers;