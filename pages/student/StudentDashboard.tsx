import React, { useContext, useState } from 'react';
import { User, Role } from '../../types';
import { DataContext } from '../../App';
import Card from '../../components/Card';
import { BusIcon, CheckCircleIcon, XCircleIcon, FeedbackIcon, UserCircleIcon } from '../../components/Icons';
import Modal from '../../components/Modal';

interface StudentDashboardProps {
  user: User;
  showFeedbackModal: boolean;
  setShowFeedbackModal: (show: boolean) => void;
}

const StarRatingInput = ({ rating, setRating }: { rating: number, setRating: (r: number) => void }) => {
  return (
    <div className="flex space-x-1">
      {[...Array(5)].map((_, i) => (
        <button key={i} type="button" onClick={() => setRating(i + 1)}>
          <svg className={`w-8 h-8 ${i < rating ? 'text-secondary' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </button>
      ))}
    </div>
  );
};


const StudentDashboard: React.FC<StudentDashboardProps> = ({ user, showFeedbackModal, setShowFeedbackModal }) => {
  const { buses, setFeedback, feedback } = useContext(DataContext);
  const assignedBus = buses.find(bus => bus.id === user.busId);
  
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newFeedback = {
        id: feedback.length + 1,
        userId: user.id,
        rating,
        comment,
        date: new Date().toISOString().split('T')[0]
    };
    setFeedback(prev => [...prev, newFeedback]);
    setShowFeedbackModal(false);
    setRating(0);
    setComment("");
    alert("Thank you for your feedback!");
  }
  
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-dark">My Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <Card title="My Profile" titleClassName="flex items-center gap-2">
             <UserCircleIcon className="w-5 h-5 text-medium" /> 
            <div className="space-y-1">
                <p><span className="font-semibold">Name:</span> {user.name}</p>
                <p><span className="font-semibold">Role:</span> {user.role}</p>
                {user.role === Role.STUDENT && <p><span className="font-semibold">Student ID:</span> {user.studentId}</p>}
            </div>
        </Card>

        <Card title="Fee Status">
            {user.feePaid ? (
                <div className="flex items-center space-x-2 text-secondary">
                    <CheckCircleIcon className="w-8 h-8" />
                    <span className="text-lg font-semibold">Paid</span>
                </div>
            ) : (
                <div className="flex items-center space-x-2 text-danger">
                    <XCircleIcon className="w-8 h-8" />
                    <span className="text-lg font-semibold">Not Paid</span>
                </div>
            )}
        </Card>

        {assignedBus ? (
            <Card title="My Bus" titleClassName="flex items-center gap-2">
                <BusIcon className="w-5 h-5 text-medium"/>
                <div className="space-y-1">
                    <p><span className="font-semibold">Bus No:</span> {assignedBus.busNo}</p>
                    <p><span className="font-semibold">Vehicle No:</span> {assignedBus.vehicleNo}</p>
                    <p><span className="font-semibold">Route:</span> {assignedBus.routeInfo}</p>
                </div>
            </Card>
        ) : (
            <Card title="My Bus">
                <p className="text-medium">You are not assigned to a bus.</p>
            </Card>
        )}

        <div className="md:col-span-2 lg:col-span-3">
          <Card>
            <button 
              onClick={() => setShowFeedbackModal(true)}
              className="w-full flex items-center justify-center space-x-2 bg-secondary text-white font-bold py-3 px-4 rounded-lg hover:bg-secondary-dark transition duration-300"
            >
              <FeedbackIcon className="w-6 h-6" />
              <span>Submit Feedback</span>
            </button>
          </Card>
        </div>
      </div>

      <Modal isOpen={showFeedbackModal} onClose={() => setShowFeedbackModal(false)} title="Submit Bus Service Feedback">
        <form onSubmit={handleFeedbackSubmit} className="space-y-6">
            <div>
                <label className="block text-sm font-medium text-medium mb-2">Overall Rating</label>
                <StarRatingInput rating={rating} setRating={setRating} />
            </div>
            <div>
                <label htmlFor="comment" className="block text-sm font-medium text-medium">Comments</label>
                <textarea 
                    id="comment"
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"
                    placeholder="Tell us about your experience..."
                ></textarea>
            </div>
            <div className="flex justify-end pt-2">
             <button type="submit" className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition duration-300 disabled:bg-gray-400" disabled={rating === 0}>
              Submit
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default StudentDashboard;