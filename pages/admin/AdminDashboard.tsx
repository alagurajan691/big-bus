import React, { useContext } from 'react';
import { DataContext } from '../../App';
import Card from '../../components/Card';
import { UsersIcon, BusIcon, FeedbackIcon } from '../../components/Icons';

const AdminDashboard: React.FC = () => {
  const { users, buses, feedback } = useContext(DataContext);
  
  const recentFeedback = [...feedback].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 3);
  const getUserName = (userId: number) => users.find(u => u.id === userId)?.name || 'Anonymous';

  return (
    <div className="space-y-6">
        <h2 className="text-3xl font-bold text-dark">Admin Dashboard</h2>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="flex items-center space-x-4">
                <div className="p-3 bg-primary-light rounded-full">
                    <UsersIcon className="w-8 h-8 text-primary" />
                </div>
                <div>
                    <p className="text-sm font-medium text-medium">Total Users</p>
                    <p className="text-3xl font-bold text-dark">{users.length}</p>
                </div>
            </Card>
            <Card className="flex items-center space-x-4">
                 <div className="p-3 bg-green-100 rounded-full">
                    <BusIcon className="w-8 h-8 text-green-600" />
                </div>
                <div>
                    <p className="text-sm font-medium text-medium">Total Buses</p>
                    <p className="text-3xl font-bold text-dark">{buses.length}</p>
                </div>
            </Card>
            <Card className="flex items-center space-x-4">
                 <div className="p-3 bg-yellow-100 rounded-full">
                    <FeedbackIcon className="w-8 h-8 text-yellow-600" />
                </div>
                <div>
                    <p className="text-sm font-medium text-medium">Total Feedback</p>
                    <p className="text-3xl font-bold text-dark">{feedback.length}</p>
                </div>
            </Card>
        </div>

        {/* Recent Feedback */}
        <Card title="Recent Feedback">
            <div className="space-y-4">
                {recentFeedback.length > 0 ? recentFeedback.map(item => (
                    <div key={item.id} className="p-3 border-b border-gray-100 last:border-b-0">
                        <div className="flex justify-between">
                            <p className="font-semibold text-dark">{getUserName(item.userId)}</p>
                            <p className="text-sm text-medium">{item.date}</p>
                        </div>
                        <p className="text-medium mt-1">{item.comment}</p>
                        <div className="flex items-center mt-1">
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} className={`w-4 h-4 ${i < item.rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            ))}
                        </div>
                    </div>
                )) : <p className="text-center text-medium py-4">No feedback yet.</p>}
            </div>
        </Card>
    </div>
  );
};

export default AdminDashboard;