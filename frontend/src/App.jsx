import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getMe, getAdminMe } from './services/api';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Reservation from './pages/Reservation';
import MyReservation from './pages/MyReservation';
import Chat from './pages/Chat';

import AdminLogin from './admin/AdminLogin';
import Dashboard from './admin/Dashboard';
import ManageTables from './admin/ManageTables';
import ManageReservations from './admin/ManageReservations';
import ManageUsers from './admin/ManageUsers';
import AdminChat from './admin/AdminChat';

function App() {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await getMe();
      if (res.data.user) setUser(res.data.user);
    } catch {}
    try {
      const res = await getAdminMe();
      if (res.data.admin) setAdmin(res.data.admin);
    } catch {}
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-dark-300 text-sm">กำลังโหลด...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-950">
      <Routes>
        {/* User Routes */}
        <Route path="/" element={<><Navbar user={user} setUser={setUser} /><Home user={user} /></>} />
        <Route path="/login" element={user ? <Navigate to="/" /> : <Login setUser={setUser} />} />
        <Route path="/register" element={user ? <Navigate to="/" /> : <Register setUser={setUser} />} />
        <Route path="/reservation" element={<><Navbar user={user} setUser={setUser} /><Reservation user={user} /></>} />
        <Route path="/my-reservations" element={user ? <><Navbar user={user} setUser={setUser} /><MyReservation /></> : <Navigate to="/login" />} />
        <Route path="/chat" element={user ? <><Navbar user={user} setUser={setUser} /><Chat user={user} /></> : <Navigate to="/login" />} />
        
        {/* Admin Routes */}
        <Route path="/admin/login" element={admin ? <Navigate to="/admin/dashboard" /> : <AdminLogin setAdmin={setAdmin} />} />
        <Route path="/admin/dashboard" element={admin ? <Dashboard admin={admin} setAdmin={setAdmin} /> : <Navigate to="/admin/login" />} />
        <Route path="/admin/tables" element={admin ? <ManageTables admin={admin} setAdmin={setAdmin} /> : <Navigate to="/admin/login" />} />
        <Route path="/admin/reservations" element={admin ? <ManageReservations admin={admin} setAdmin={setAdmin} /> : <Navigate to="/admin/login" />} />
        <Route path="/admin/users" element={admin ? <ManageUsers admin={admin} setAdmin={setAdmin} /> : <Navigate to="/admin/login" />} />
        <Route path="/admin/chat" element={admin ? <AdminChat admin={admin} setAdmin={setAdmin} /> : <Navigate to="/admin/login" />} />
      </Routes>
    </div>
  );
}

export default App;
