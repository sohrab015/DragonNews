import React from 'react';
import { Link } from 'react-router';

const Reg = () => {
    return (
        <div className='flex justify-center min-h-screen items-center'>

            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <h1 className='font-semibold text-2xl text-center py-5'>Register Your Account</h1>
                <div className="card-body">
                    <form className="fieldset">

                        <label className="label">Your Name</label>
                        <input type="text" className="input" placeholder="Name" name='name' />

                        <label className="label">Photo URL</label>
                        <input type="text" className="input" placeholder="Your Profile URL" name='photo' />
                        
                        <label className="label">Email</label>
                        <input type="email" className="input" placeholder="Email" name='email' />

                        <label className="label">Password</label>
                        <input type="password" className="input" placeholder="Password" name='pass' />

                        <p className='font-semibold'>
                            Already Have an Account?
                            <Link to={'/auth/login'} className='link link-hover text-secondary'> LogIn</Link>
                        </p>
                        <button className="btn btn-neutral mt-4">Register</button>
                    </form>
                </div>
            </div>

        </div>
    );
};

export default Reg;