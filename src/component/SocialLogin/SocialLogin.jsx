import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const SocialLogin = () => {
    return (
        <div>
            <h2 className='font-bold mb-5 text-center'>LogIn With</h2>

            <div className='space-y-5'>
                <button className='btn py-2 h-full btn-outline btn-secondary w-full'>
                    <FaGoogle ></FaGoogle> LogIn With Google
                </button>
                <button className='btn btn-outline py-2 btn-primary h-full w-full'>
                    <FaGithub></FaGithub> LogIn With GitHub
                </button>
            </div>
        </div>
    );
};

export default SocialLogin;