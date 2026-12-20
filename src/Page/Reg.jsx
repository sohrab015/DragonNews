import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthContext';

const Reg = () => {

    const { createUser, setUser, updateUser } = use(AuthContext)
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleReg = (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);

        const name = e.target.name.value;
        const photo = e.target.photo.value;
        const email = e.target.email.value;
        const pass = e.target.pass.value;

        createUser(email, pass).then(result => {
            updateUser({ displayName: name, photoURL: photo }).then(() => {
                setUser({ ...result.user, displayName: name, photoURL: photo })
                navigate('/');
            }).catch(err => {
                setError(err.code.replace('auth/', '').replaceAll('-', ' '))
            })

        }).catch(err => {
            setError(err.code.replace('auth/', '').replaceAll('-', ' '))
        }).finally(() => setSubmitting(false))
    }

    return (
        <div className='flex min-h-[70vh] items-center justify-center px-4'>

            <div className="card w-full max-w-md border border-base-300 bg-base-100 shadow-xl">
                <div className="card-body p-6 sm:p-8">
                    <h1 className='text-center text-2xl font-bold text-primary'>Create an account</h1>
                    <p className='mb-2 text-center text-sm text-accent'>Join Dragon News today</p>
                    <form onSubmit={handleReg} className="space-y-3">

                        <label className="label">Your Name</label>
                        <input type="text" className="input input-bordered w-full" placeholder="Name" name='name' required />

                        <label className="label">Photo URL</label>
                        <input type="url" className="input input-bordered w-full" placeholder="https://example.com/photo.jpg" name='photo' required />

                        <label className="label">Email</label>
                        <input type="email" className="input input-bordered w-full" placeholder="Email" name='email' required />

                        <label className="label">Password</label>
                        <input type="password" className="input input-bordered w-full" placeholder="At least 6 characters" name='pass' minLength={6} required />

                        <p className='text-sm'>
                            Already have an account?
                            <Link to={'/auth/login'} className='link link-hover text-secondary'> LogIn</Link>
                        </p>
                        <button type='submit' disabled={submitting} className="btn btn-primary mt-2 w-full text-white">
                            {submitting ? <span className='loading loading-spinner loading-sm'></span> : 'Register'}
                        </button>
                    </form>
                    {error && <p className='mt-3 rounded-lg bg-error/10 px-3 py-2 text-center text-sm text-error'>{error}</p>}
                </div>
            </div>

        </div>
    );
};

export default Reg;