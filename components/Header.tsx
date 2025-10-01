import React, { useState, useContext } from 'react';
import { User, Role } from '../types';
import { BusIcon, UserCircleIcon, MenuIcon, BellIcon } from './Icons';
import { DataContext } from '../App';
import NotificationsPanel from './NotificationsPanel';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
  onToggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout, onToggleSidebar }) => {
  const { notifications } = useContext(DataContext);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const relevantNotifications = user
    ? notifications.filter(n => {
        if (n.recipient === 'ALL') return true;
        if (n.recipient === 'STUDENTS' && (user.role === Role.STUDENT || user.role === Role.STAFF)) return true;
        if (n.recipient === user.busId) return true;
        return false;
      })
    : [];
  
  return (
    <header className="bg-white text-dark border-b border-gray-200 sticky top-0 z-20">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          {user && (
             <button onClick={onToggleSidebar} className="text-medium hover:text-primary">
                <MenuIcon className="h-6 w-6" />
             </button>
          )}
          <div className="hidden sm:flex items-center space-x-3">
             <BusIcon className="h-8 w-8 text-primary" />
             <h1 className="text-2xl font-bold tracking-wider text-primary">BIG BUS</h1>
          </div>
        </div>
        {user && (
          <div className="flex items-center space-x-4">
             <div className="relative">
              <button onClick={() => setIsNotificationsOpen(!isNotificationsOpen)} className="text-medium hover:text-primary relative">
                <BellIcon className="h-6 w-6" />
                {relevantNotifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-xs font-medium text-white">
                    {relevantNotifications.length}
                  </span>
                )}
              </button>
              {isNotificationsOpen && (
                <NotificationsPanel 
                  user={user} 
                  notifications={relevantNotifications} 
                  onClose={() => setIsNotificationsOpen(false)} 
                />
              )}
            </div>

            <div className="flex items-center space-x-2">
                <UserCircleIcon className="h-6 w-6 text-medium" />
                <span className="hidden sm:inline font-medium text-dark">{user.name} ({user.role})</span>
            </div>
            <button
              onClick={onLogout}
              className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded-lg transition duration-300"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;