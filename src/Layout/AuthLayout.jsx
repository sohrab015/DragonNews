import React from 'react';
import NavBar from '../component/NavBar/NavBar';
import { Outlet } from 'react-router';

const AuthLayout = () => {
    return (
        <div className='min-h-screen bg-[radial-gradient(circle_at_top,#fff0f3,transparent_45%),linear-gradient(135deg,#f8f8f8,#ececec)]'>

            <header className='mx-auto w-[94%] max-w-7xl py-4'>
                <NavBar></NavBar>
            </header>

            <main className='w-11/12 mx-auto py-5'>
                <Outlet></Outlet>
            </main>
        </div>
    );
};

export default AuthLayout;