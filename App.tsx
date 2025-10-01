import React, { useState, createContext } from 'react';
import { User, Role, Bus, Feedback, Notification } from './types';
import { MOCK_USERS, MOCK_BUSES, MOCK_FEEDBACK, MOCK_NOTIFICATIONS } from './constants';
import Login from './pages/Login';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageBuses from './pages/admin/ManageBuses';
import ViewFeedback from './pages/admin/ViewFeedback';
import ManageAnnouncements from './pages/admin/ManageAnnouncements';
import DriverDashboard from './pages/driver/DriverDashboard';
import StudentDashboard from './pages/student/StudentDashboard';
import BusDetailsPage from './pages/common/BusDetailsPage';
import StudentRoster from './pages/admin/StudentRoster';

export type Page = 'dashboard' | 'users' | 'buses' | 'feedback' | 'announcements' | 'bus-details' | 'profile' | 'student-roster';

// Define the shape of the context data
interface IDataContext {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  buses: Bus[];
  setBuses: React.Dispatch<React.SetStateAction<Bus[]>>;
  feedback: Feedback[];
  setFeedback: React.Dispatch<React.SetStateAction<Feedback[]>>;
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
  addNotification: (notification: Omit<Notification, 'id' | 'date'>) => void;
  updateBusLocation: (busId: number) => void;
}

// Create the context with a default value, properly typed. This fixes all context-related errors.
export const DataContext = createContext<IDataContext>({} as IDataContext);

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [buses, setBuses] = useState<Bus[]>(MOCK_BUSES);
  const [feedback, setFeedback] = useState<Feedback[]>(MOCK_FEEDBACK);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Modals state for student/driver dashboards
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);


  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleNavigate = (page: Page) => {
    if (page === 'feedback' && currentUser && (currentUser.role === Role.STUDENT || currentUser.role === Role.STAFF)) {
        setShowFeedbackModal(true);
    } else if (page === 'profile' && currentUser && currentUser.role === Role.DRIVER) {
        setShowProfileModal(true);
    } else {
        setCurrentPage(page);
    }
  };

  const addNotification = (notificationData: Omit<Notification, 'id' | 'date'>) => {
    const newNotification: Notification = {
      ...notificationData,
      id: notifications.length + 1,
      date: new Date().toISOString().split('T')[0],
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const updateBusLocation = (busId: number) => {
    setBuses(prevBuses => {
      return prevBuses.map(bus => {
        if (bus.id === busId) {
          const newIndex = (bus.currentRouteIndex + 1) % bus.route.length;
          return { ...bus, location: bus.route[newIndex], currentRouteIndex: newIndex };
        }
        return bus;
      });
    });
    alert(`Bus location updated for bus ID ${busId}.`);
  };


  const renderContent = () => {
    if (!currentUser) return <Login onLogin={handleLogin} />;

    switch (currentUser.role) {
      case Role.ADMIN:
        switch (currentPage) {
          case 'dashboard': return <AdminDashboard />;
          case 'users': return <ManageUsers />;
          case 'buses': return <ManageBuses />;
          case 'feedback': return <ViewFeedback />;
          case 'announcements': return <ManageAnnouncements />;
          case 'student-roster': return <StudentRoster />;
          default: return <AdminDashboard />;
        }
      case Role.DRIVER:
         switch (currentPage) {
          case 'dashboard': return <DriverDashboard user={currentUser} showProfileModal={showProfileModal} setShowProfileModal={setShowProfileModal} />;
          case 'bus-details': return <BusDetailsPage user={currentUser} />;
          default: return <DriverDashboard user={currentUser} showProfileModal={showProfileModal} setShowProfileModal={setShowProfileModal} />;
        }
      case Role.STUDENT:
      case Role.STAFF:
         switch (currentPage) {
          case 'dashboard': return <StudentDashboard user={currentUser} showFeedbackModal={showFeedbackModal} setShowFeedbackModal={setShowFeedbackModal} />;
          case 'bus-details': return <BusDetailsPage user={currentUser} />;
          default: return <StudentDashboard user={currentUser} showFeedbackModal={showFeedbackModal} setShowFeedbackModal={setShowFeedbackModal} />;
        }
      default:
        return <div>Invalid user role.</div>;
    }
  };

  const contextValue = {
    users, setUsers,
    buses, setBuses,
    feedback, setFeedback,
    notifications, setNotifications,
    addNotification,
    updateBusLocation
  };

  return (
    <DataContext.Provider value={contextValue}>
      <div className="flex flex-col min-h-screen bg-light font-sans">
        <Header user={currentUser} onLogout={handleLogout} onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        <div className="flex flex-1">
          {currentUser && (
            <Sidebar 
              user={currentUser} 
              currentPage={currentPage} 
              onNavigate={handleNavigate}
              isOpen={isSidebarOpen}
              onClose={() => setIsSidebarOpen(false)}
            />
          )}
          <main className={`flex-1 p-4 sm:p-6 transition-all duration-300 ${currentUser && isSidebarOpen ? 'lg:ml-64' : ''}`}>
            {renderContent()}
          </main>
        </div>
      </div>
    </DataContext.Provider>
  );
};

export default App;