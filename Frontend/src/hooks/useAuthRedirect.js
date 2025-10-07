import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

/**
 * Custom hook to redirect users based on their role
 * - Admins are redirected to /admin
 * - Customers stay on customer pages
 */
export const useAuthRedirect = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { token, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token && user) {
      // If admin tries to access customer pages, redirect to admin dashboard
      if (user.isAdmin && !location.pathname.startsWith('/admin')) {
        navigate('/admin', { replace: true });
      }
      
      // If customer tries to access admin pages, redirect to home
      if (!user.isAdmin && location.pathname.startsWith('/admin')) {
        navigate('/', { replace: true });
      }
    }
  }, [token, user, location.pathname, navigate]);
};

export default useAuthRedirect;
