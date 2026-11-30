import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Furniture from './pages/Furniture';
import Appliances from './pages/Appliances';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import AddPropertyForm from './components/AddPropertyForm';
import MyBookings from './components/MyBookings';
import Footer from './components/Footer';

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user] = useState(() => JSON.parse(localStorage.getItem('user') || '{}'));
  const [isRegistering, setIsRegistering] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    window.location.href = "/";
  };

  const handleToggleTheme = () => {
    setDarkMode(prev => !prev);
  };

  const bg = darkMode ? '#121212' : '#FDFBF7';

  return (
    <Router>
      <div className="re-app" style={{ backgroundColor: bg, fontFamily: "'Inter', sans-serif", transition: 'background-color 0.3s' }}>
        <Navbar 
          token={token} 
          onLogout={handleLogout} 
          user={user}
          onOpenAddModal={() => setIsAddModalOpen(true)}
          darkMode={darkMode}
          onToggleTheme={handleToggleTheme}
        />
        
        <main className="re-main">
        <Routes>
          {token ? (
            <>
              <Route path="/" element={<Home token={token} darkMode={darkMode} />} />
              <Route path="/furniture" element={<Furniture darkMode={darkMode} />} />
              <Route path="/appliances" element={<Appliances darkMode={darkMode} />} />
              <Route path="/my-bookings" element={<MyBookings darkMode={darkMode} />} />
              <Route path="*" element={<Navigate to="/" />} />
            </>
          ) : (
            <Route path="*" element={
                isRegistering ? 
                <RegisterForm onSwitchToLogin={() => setIsRegistering(false)} darkMode={darkMode} /> : 
                <LoginForm onSwitchToRegister={() => setIsRegistering(true)} darkMode={darkMode} />
            } />
          )}
        </Routes>
        </main>

        <AddPropertyForm 
          isOpen={isAddModalOpen} 
          onClose={() => setIsAddModalOpen(false)} 
          onPropertyAdded={() => window.location.reload()}
          darkMode={darkMode}
        />

        <Footer token={token} darkMode={darkMode} />
      </div>
    </Router>
  );
}

export default App;