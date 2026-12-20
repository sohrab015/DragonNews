import React, { use } from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';
import { AuthContext } from '../../Provider/AuthContext';
import { useLocation, useNavigate } from 'react-router';

const SocialLogin = () => {
    const { googleLogIn, githubLogIn } = use(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from?.pathname || '/';

    const handleSocialLogin = (providerLogin) => {
        providerLogin()
            .then(() => navigate(from, { replace: true }))
            .catch(() => {});
    };

    return (
        <div className='mb-5 rounded-xl border border-base-300 bg-base-100 p-4 shadow-sm'>
            <h2 className='mb-4 text-center font-bold text-primary'>Login With</h2>

            <div className='grid grid-cols-1 gap-2'>
                <button type='button' onClick={() => handleSocialLogin(googleLogIn)} className='btn btn-outline btn-secondary w-full'>
                    <FaGoogle /> Google
                </button>
                <button type='button' onClick={() => handleSocialLogin(githubLogIn)} className='btn btn-outline btn-primary w-full'>
                    <FaGithub /> GitHub
                </button>
            </div>
        </div>
    );
};

export default SocialLogin;