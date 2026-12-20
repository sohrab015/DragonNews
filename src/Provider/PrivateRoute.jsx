import React, { use } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from './AuthProvider';

const PrivateRoute = ({ children }) => {
    const { user, loading } = use(AuthContext);
    const location = useLocation();

    if (loading) {
        return (
            <div className='flex min-h-screen items-center justify-center'>
                <span className='loading loading-spinner loading-lg text-primary'></span>
            </div>
        );
    }

    if (!user) {
        return <Navigate to='/auth/login' state={{ from: location }} replace />;
    }

    return children;
};

export default PrivateRoute;