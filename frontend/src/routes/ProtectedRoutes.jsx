import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

//Navigate is used to redirect the user to another route 
//useLocation gives you the current url location 
//Outlet is a placeholder where the nested protected routes will render

export default function ProtectedRoutes() {
    const { isAuthenticated } = useAuth();
    const location = useLocation();

    if(!isAuthenticated) {
        return <Navigate to="/login" replace state={{ from: location.pathname }} />;
    }   
    return <Outlet/>;  
};
