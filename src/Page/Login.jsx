import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthContext';

const Login = () => {

    const { logIn, googleLogIn, githubLogIn } = use(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from?.pathname || '/';
    const [err, setErr] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleLogIn = (e) => {
        e.preventDefault();
        setErr('');
        setSubmitting(true);

        const email = e.target.email.value;
        const pass = e.target.pass.value;

        logIn(email, pass).then(() => {
            navigate(from, { replace: true })
        }).catch(err => {
            setErr(err.code.replace('auth/', '').replaceAll('-', ' '))
        }).finally(() => setSubmitting(false))
    }

    const handleSocialLogin = (providerLogin) => {
        setErr('');
        providerLogin()
            .then(() => navigate(from, { replace: true }))
            .catch((error) => setErr(error.code.replace('auth/', '').replaceAll('-', ' ')));
    };

    return (
        <div className='flex min-h-[70vh] items-center justify-center px-4'>

            <div className="card w-full max-w-md border border-base-300 bg-base-100 shadow-xl">
                <div className="card-body p-6 sm:p-8">
                    <h1 className='text-center text-2xl font-bold text-primary'>Welcome back</h1>
                    <p className='mb-2 text-center text-sm text-accent'>Login to continue reading</p>
                    <form onSubmit={handleLogIn} className="space-y-3">

                        <label className="label">Email</label>
                        <input type="email" className="input input-bordered w-full" placeholder="Email" name='email' required />

                        <label className="label">Password</label>
                        <input type="password" className="input input-bordered w-full" placeholder="Password" name='pass' required />

                        <p className='text-sm'>
                            Don't have an account?
                            <Link to={'/auth/reg'} className='link link-hover text-secondary'> Register</Link>
                        </p>
                        <button disabled={submitting} className="btn btn-primary mt-2 w-full text-white">
                            {submitting ? <span className='loading loading-spinner loading-sm'></span> : 'Login'}
                        </button>

                    </form>

                    {
                        err && <p className='mt-3 rounded-lg bg-error/10 px-3 py-2 text-center text-sm text-error'>{err}</p>
                    }

                    <div className='divider my-3 text-xs'>OR</div>
                    <div className='grid grid-cols-2 gap-3'>
                        <button type='button' onClick={() => handleSocialLogin(googleLogIn)} className='btn btn-outline btn-sm'>Google</button>
                        <button type='button' onClick={() => handleSocialLogin(githubLogIn)} className='btn btn-outline btn-sm'>GitHub</button>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default Login;