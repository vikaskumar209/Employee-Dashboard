import { useState } from 'react';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import Dashboard from './Component/Dashboard';

// type PageType = 'login' | 'signup' | 'dashboard';

function App() {
  const [currentPage, setCurrentPage] = useState<any>('login');

  const handleLoginSuccess = () => {
    setCurrentPage('dashboard');
  };

  const handleSignupSuccess = () => {
    setCurrentPage('login');
  };

  const handleGoToSignup = () => {
    setCurrentPage('signup');
  };

  const handleGoToLogin = () => {
    setCurrentPage('login');
  };

  return (
    <div>
      {currentPage === 'dashboard' && (
        <Dashboard />
      )}
      {currentPage === 'login' && (
        <Login
          onLoginSuccess={handleLoginSuccess}
          onGoToSignup={handleGoToSignup}
        />
      )}
      {currentPage === 'signup' && (
        <Signup
          onSignupSuccess={handleSignupSuccess}
          onGoToLogin={handleGoToLogin}
        />
      )}
    </div>
  );
}

export default App;
