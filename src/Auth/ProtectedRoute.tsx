import { Navigate, useLocation } from 'react-router-dom';
import { checkIfUserIsAuthenticated } from './auth';

interface ProtectedRouteProps {
  children: React.ReactNode; // Define children prop
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  // Example authentication logic
  const isAuthenticated = checkIfUserIsAuthenticated();
  
  const location = useLocation();
  
  if (!isAuthenticated) {
    // Redirect the user to the login page with the intended location as state
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;