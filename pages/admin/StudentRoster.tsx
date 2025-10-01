import React, { useContext, useMemo, useState } from 'react';
import Card from '../../components/Card';
import { DataContext } from '../../App';
import { Role } from '../../types';

const StudentRoster: React.FC = () => {
    const { users, buses } = useContext(DataContext);
    const [searchTerm, setSearchTerm] = useState('');

    const studentData = useMemo(() => {
        const students = users.filter(u => u.role === Role.STUDENT || u.role === Role.STAFF);

        return students.map(student => {
            const bus = buses.find(b => b.id === student.busId);
            const driver = bus ? users.find(u => u.id === bus.driverId) : null;
            return {
                ...student,
                busNo: bus ? bus.busNo : 'N/A',
                driverName: driver ? driver.name : 'N/A',
            };
        });
    }, [users, buses]);

    const filteredStudents = useMemo(() => {
        if (!searchTerm) {
            return studentData;
        }
        return studentData.filter(student =>
            student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (student.studentId && student.studentId.toLowerCase().includes(searchTerm.toLowerCase())) ||
            student.busNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.driverName.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [studentData, searchTerm]);

    return (
        <Card title="Student Bus Roster">
            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Search by student, bus, or driver..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="block w-full max-w-md px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                />
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-medium uppercase tracking-wider">Student Name</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-medium uppercase tracking-wider">Student/Staff ID</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-medium uppercase tracking-wider">Assigned Bus</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-medium uppercase tracking-wider">Driver Name</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {filteredStudents.length > 0 ? (
                            filteredStudents.map((student) => (
                                <tr key={student.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-dark">{student.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-medium">{student.studentId || 'N/A (Staff)'}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${student.busId ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                                            {student.busNo}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-medium">{student.driverName}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4} className="text-center py-8 text-medium">
                                    No students found matching your search.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default StudentRoster;