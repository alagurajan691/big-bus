import React from 'react';
import { User, Role } from '../types';
import { Page } from '../App';
import { MapIcon, UsersIcon, FeedbackIcon, BusIcon, MegaphoneIcon, ClipboardListIcon } from './Icons';

interface SidebarProps {
  user: User;
  currentPage: Page;
  onNavigate: (page: Page) => void;
  isOpen: boolean;
  onClose: () => void;
}

const SidebarLink: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 text-left text-sm font-medium rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-primary-light text-primary font-semibold'
        : 'text-medium hover:bg-gray-100 hover:text-dark'
    }`}
  >
    <span className="mr-3">{icon}</span>
    <span>{label}</span>
  </button>
);

const Sidebar: React.FC<SidebarProps> = ({ user, currentPage, onNavigate, isOpen, onClose }) => {
  const commonLinks: { page: Page; label: string; icon: React.ReactNode }[] = [
    { page: 'dashboard', label: 'Dashboard', icon: <MapIcon className="w-5 h-5" /> },
    { page: 'bus-details', label: 'My Bus Details', icon: <BusIcon className="w-5 h-5" /> },
  ];
  
  const studentLinks: { page: Page; label: string; icon: React.ReactNode }[] = [
    ...commonLinks,
    { page: 'feedback', label: 'Submit Feedback', icon: <FeedbackIcon className="w-5 h-5" /> },
  ];

  const driverLinks: { page: Page; label: string; icon: React.ReactNode }[] = [
    ...commonLinks,
    { page: 'profile', label: 'Edit Profile', icon: <UsersIcon className="w-5 h-5" /> },
  ];

  const adminLinks: { page: Page; label: string; icon: React.ReactNode }[] = [
    { page: 'dashboard', label: 'Dashboard', icon: <MapIcon className="w-5 h-5" /> },
    { page: 'users', label: 'Manage Users', icon: <UsersIcon className="w-5 h-5" /> },
    { page: 'buses', label: 'Manage Buses', icon: <BusIcon className="w-5 h-5" /> },
    { page: 'student-roster', label: 'Student Roster', icon: <ClipboardListIcon className="w-5 h-5" /> },
    { page: 'feedback', label: 'View Feedback', icon: <FeedbackIcon className="w-5 h-5" /> },
    { page: 'announcements', label: 'Announcements', icon: <MegaphoneIcon className="w-5 h-5" /> },
  ];

  let links;
  switch (user.role) {
    case Role.ADMIN:
      links = adminLinks;
      break;
    case Role.DRIVER:
      links = driverLinks;
      break;
    case Role.STUDENT:
    case Role.STAFF:
      links = studentLinks;
      break;
    default:
      links = [];
  }

  return (
    <>
      <div className={`fixed inset-0 bg-black bg-opacity-30 z-30 lg:hidden ${isOpen ? 'block' : 'hidden'}`} onClick={onClose}></div>
      <aside className={`fixed top-0 left-0 h-full bg-white border-r border-gray-200 w-64 z-40 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:top-auto lg:mt-[65px]`}>
        <div className="p-4 space-y-2">
          {links.map(link => (
            <SidebarLink
              key={link.page}
              icon={link.icon}
              label={link.label}
              isActive={currentPage === link.page}
              onClick={() => {
                  onNavigate(link.page)
                  onClose()
              }}
            />
          ))}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;