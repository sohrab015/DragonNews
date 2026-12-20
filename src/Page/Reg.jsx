import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Reg = () => {

    const { createUser, user, setUser, updateUser } = use(AuthContext)

    const handleReg = (e) => {
        e.preventDefault();

        const name = e.target.name.value;
        const photo = e.target.photo.value;
        const email = e.target.email.value;
        const pass = e.target.pass.value;

        createUser(email, pass).then(result => {
            // console.log(result.user)

            updateUser({ displayName: name, photoURL: photo }).then(() => {
                setUser({ ...user, displayName: name, photoURL: photo })
            }).catch(err => {
                console.log(err)
                setUser(user)
            })

        }).catch(err => {
            console.log(err)
        })
    }

    return (
        <div className='flex justify-center min-h-screen items-center'>

            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <h1 className='font-semibold text-2xl text-center py-5'>Register Your Account</h1>
                <div className="card-body">
                    <form onSubmit={handleReg} className="fieldset">

                        <label className="label">Your Name</label>
                        <input type="text" className="input" placeholder="Name" name='name' required />

                        <label className="label">Photo URL</label>
                        <input type="text" className="input" placeholder="Your Profile URL" name='photo' required />

                        <label className="label">Email</label>
                        <input type="email" className="input" placeholder="Email" name='email' required />

                        <label className="label">Password</label>
                        <input type="password" className="input" placeholder="Password" name='pass' required />

                        <p className='font-semibold'>
                            Already Have an Account?
                            <Link to={'/auth/login'} className='link link-hover text-secondary'> LogIn</Link>
                        </p>
                        <button type='submit' className="btn btn-neutral mt-4">Register</button>
                    </form>
                </div>
            </div>

        </div>
    );
};

export default Reg;