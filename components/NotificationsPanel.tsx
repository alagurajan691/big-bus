import React from 'react';
import { Notification, NotificationType, User, Role } from '../types';
import { BellIcon, AlertTriangleIcon, MegaphoneIcon } from './Icons';

interface NotificationsPanelProps {
  user: User;
  notifications: Notification[];
  onClose: () => void;
}

const NotificationIcon: React.FC<{ type: NotificationType }> = ({ type }) => {
  switch (type) {
    case NotificationType.EMERGENCY:
      return <div className="p-2 bg-red-100 rounded-full"><AlertTriangleIcon className="w-5 h-5 text-red-600" /></div>;
    case NotificationType.FEE:
      return <div className="p-2 bg-blue-100 rounded-full"><span className="font-bold text-blue-600">$</span></div>;
    case NotificationType.ANNOUNCEMENT:
        return <div className="p-2 bg-green-100 rounded-full"><MegaphoneIcon className="w-5 h-5 text-green-600" /></div>;
    case NotificationType.DELAY:
      return <div className="p-2 bg-yellow-100 rounded-full"><BellIcon className="w-5 h-5 text-yellow-600" /></div>;
    default:
      return <div className="p-2 bg-gray-100 rounded-full"><BellIcon className="w-5 h-5 text-gray-600" /></div>;
  }
};

const NotificationsPanel: React.FC<NotificationsPanelProps> = ({ user, notifications, onClose }) => {
  return (
    <div className="absolute right-0 mt-2 w-80 max-w-sm bg-white rounded-lg shadow-xl border z-50">
        <div className="p-4 border-b">
            <h3 className="font-semibold text-gray-800">Notifications</h3>
        </div>
        <div className="max-h-96 overflow-y-auto">
            {notifications.length > 0 ? (
                notifications.map(n => (
                    <div key={n.id} className="flex items-start gap-4 p-4 hover:bg-gray-50 border-b">
                        <NotificationIcon type={n.type} />
                        <div>
                            <p className={`font-semibold ${n.type === NotificationType.EMERGENCY ? 'text-red-600' : 'text-gray-700'}`}>{n.title}</p>
                            <p className="text-sm text-gray-500">{n.message}</p>
                            <p className="text-xs text-gray-400 mt-1">{n.date}</p>
                        </div>
                    </div>
                ))
            ) : (
                <div className="p-8 text-center text-gray-500">
                    <p>No new notifications.</p>
                </div>
            )}
        </div>
    </div>
  );
};

export default NotificationsPanel;