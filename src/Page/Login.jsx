import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Login = () => {

    const { logIn } = use(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from?.pathname || '/';
    const [err, setErr] = useState('');

    const handleLogIn = (e) => {
        e.preventDefault();
        setErr('');

        const email = e.target.email.value;
        const pass = e.target.pass.value;

        logIn(email, pass).then(() => {
            navigate(from, { replace: true })
        }).catch(err => {
            setErr(err.code)
        })
    }

    return (
        <div className='flex justify-center min-h-screen items-center'>

            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <h1 className='font-semibold text-2xl text-center py-5'>LogIn Your Account</h1>
                <div className="card-body">
                    <form onSubmit={handleLogIn} className="fieldset">

                        <label className="label">Email</label>
                        <input type="email" className="input" placeholder="Email" name='email' />

                        <label className="label">Password</label>
                        <input type="password" className="input" placeholder="Password" name='pass' />

                        <p className='font-semibold'>
                            Don't Have an Account?
                            <Link to={'/auth/reg'} className='link link-hover text-secondary'> Register</Link>
                        </p>
                        <button className="btn btn-neutral mt-4">Login</button>

                    </form>

                    {
                        err && <p>{err}</p>
                    }

                </div>
            </div>

        </div>
    );
};

export default Login;