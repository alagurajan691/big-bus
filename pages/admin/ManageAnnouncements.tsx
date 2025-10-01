import React, { useContext, useState, useMemo } from 'react';
import Card from '../../components/Card';
import { DataContext } from '../../App';
import { NotificationType, Notification } from '../../types';
import { MegaphoneIcon } from '../../components/Icons';

const ManageAnnouncements: React.FC = () => {
    const { notifications, addNotification } = useContext(DataContext);
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');

    const announcements = useMemo(() => {
        return notifications
            .filter(n => n.type === NotificationType.ANNOUNCEMENT)
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, [notifications]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !message) {
            alert("Please fill in both title and message.");
            return;
        }

        addNotification({
            type: NotificationType.ANNOUNCEMENT,
            title,
            message,
            recipient: 'ALL',
        });

        setTitle('');
        setMessage('');
        alert("Announcement posted successfully!");
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
                <Card title="Create New Announcement">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-medium">Title</label>
                            <input
                                type="text"
                                id="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-medium">Message</label>
                            <textarea
                                id="message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                rows={4}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"
                                required
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition duration-300"
                        >
                            Post Announcement
                        </button>
                    </form>
                </Card>
            </div>
             <div className="lg:col-span-2">
                <Card title="Announcement History">
                    <div className="space-y-4 max-h-[70vh] overflow-y-auto">
                        {announcements.length > 0 ? announcements.map(n => (
                            <div key={n.id} className="flex items-start gap-4 p-4 border rounded-lg">
                                <div className="p-2 bg-green-100 rounded-full mt-1">
                                    <MegaphoneIcon className="w-5 h-5 text-green-600" />
                                </div>
                                <div>
                                    <p className="font-semibold text-dark">{n.title}</p>
                                    <p className="text-sm text-medium">{n.message}</p>
                                    <p className="text-xs text-gray-400 mt-1">{n.date}</p>
                                </div>
                            </div>
                        )) : (
                            <p className="text-center text-medium py-8">No announcements have been posted yet.</p>
                        )}
                    </div>
                </Card>
             </div>
        </div>
    );
};

export default ManageAnnouncements;