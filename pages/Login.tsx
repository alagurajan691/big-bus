import React, { useState, useContext } from 'react';
import { User, Role } from '../types';
import { DataContext } from '../App';
import Card from '../components/Card';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [collegeName, setCollegeName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { users } = useContext(DataContext);
  
  const handleRoleClick = (role: Role) => {
    const user = users.find(u => u.role === role);
    if (user) {
      setCollegeName('PSNA COLLEGE OF ENGINEERING AND TECHNOLOGY');
      setEmail(user.email);
      setPassword(user.password || '');
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collegeName.trim()) {
        setError('Please enter the college name.');
        return;
    }
    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {
      onLogin(user);
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 p-4">
      <Card className="w-full max-w-md shadow-xl">
        <h2 className="text-3xl font-bold text-center text-primary mb-6">Welcome to BIG BUS</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="collegeName" className="block text-sm font-medium text-medium">College Name</label>
            <input
              type="text"
              id="collegeName"
              value={collegeName}
              onChange={(e) => setCollegeName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="e.g., PSNA College"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-medium">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-medium">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="••••••••"
              required
            />
          </div>
          {error && <p className="text-sm text-danger">{error}</p>}
          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Login
            </button>
          </div>
        </form>
      </Card>
      <div className="mt-8 w-full max-w-md">
        <p className="text-center font-semibold text-medium mb-3">Quick Logins for Demo</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <button onClick={() => handleRoleClick(Role.ADMIN)} className="bg-white border border-gray-300 hover:bg-gray-100 text-medium py-2 px-4 rounded-lg text-sm transition">Admin</button>
            <button onClick={() => handleRoleClick(Role.DRIVER)} className="bg-white border border-gray-300 hover:bg-gray-100 text-medium py-2 px-4 rounded-lg text-sm transition">Driver</button>
            <button onClick={() => handleRoleClick(Role.STUDENT)} className="bg-white border border-gray-300 hover:bg-gray-100 text-medium py-2 px-4 rounded-lg text-sm transition">Student</button>
            <button onClick={() => handleRoleClick(Role.STAFF)} className="bg-white border border-gray-300 hover:bg-gray-100 text-medium py-2 px-4 rounded-lg text-sm transition">Staff</button>
        </div>
      </div>
    </div>
  );
};

export default Login;