import React, { use } from 'react';
import { NavLink, Link } from 'react-router';
import userIcon from '../../assets/user.png';
import { AuthContext } from '../../Provider/AuthContext';

const NavBar = () => {
    const { user, logOut } = use(AuthContext);

    const handleLogOut = () => {
        logOut()
            .then(() => {
                console.log('User logged out successfully');
            })
            .catch((error) => {
                console.error(error);
            });
    };

    return (
        <div className='flex flex-wrap items-center justify-between gap-3 rounded-xl border border-base-300 bg-base-100 px-4 py-3 shadow-sm'>
            <div className='hidden items-center gap-2 sm:flex'>
                <span className='h-2 w-2 rounded-full bg-secondary'></span>
                <span className='text-sm font-bold text-primary'>Dragon News</span>
            </div>

            <div className='order-3 flex w-full justify-center gap-1 border-t border-base-300 pt-2 sm:order-none sm:w-auto sm:border-0 sm:pt-0'>
                <NavLink className='nav-link px-3 py-2' to='/'>Home</NavLink>
                <NavLink className='nav-link px-3 py-2' to='/category/1'>Breaking</NavLink>
                <NavLink className='nav-link px-3 py-2' to='/category/3'>Technology</NavLink>
            </div>

            <div className='flex items-center gap-2'>

                <img
                    className='h-9 w-9 rounded-full border-2 border-base-300 object-cover'
                    src={user?.photoURL ? user.photoURL : userIcon}
                    alt={user?.displayName || "User"}
                />

                {user ? (
                    <button onClick={handleLogOut} className='btn btn-primary btn-sm px-4 text-white'>
                        Logout
                    </button>
                ) : (
                    <Link to='/auth/login' className='btn btn-primary btn-sm px-4 text-white'>
                        Login
                    </Link>
                )}
            </div>
        </div>
    );
};

export default NavBar;
