import React, { use } from 'react';
import { NavLink, Link } from 'react-router';
import userIcon from '../../assets/user.png';
import { AuthContext } from '../../Provider/AuthProvider';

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
        <div className='flex justify-between items-center'>
            <div className=''></div>

            <div className='nav flex gap-5 text-accent'>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Career</NavLink>
            </div>

            <div className='login-btn flex items-center gap-5'>

                <img
                    className='w-10 h-10 rounded-full object-cover'
                    src={user?.photoURL ? user.photoURL : userIcon}
                    alt="User"
                />

                {user ? (
                    <button onClick={handleLogOut} className='btn btn-primary px-10'>
                        LogOut
                    </button>
                ) : (
                    <Link to='/auth/login' className='btn btn-primary px-10'>
                        LogIn
                    </Link>
                )}
            </div>
        </div>
    );
};

export default NavBar;
